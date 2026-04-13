using FluentValidation.AspNetCore;
using MassTransit;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.HttpLogging;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;
using MicrovacWebCore.Helpers;
using Model.Oss.MessageQueue;
using ServiceExternal.Data;
using ServiceExternal.Helpers;
using ServiceExternal.Services;
using ServiceExternal.Storage;
using ServiceSehati.Services;
using System;

namespace ServiceExternal
{
    public class Startup
    {
        private readonly IConfiguration Configuration;

        /// <summary>
        /// Default constructor.
        /// </summary>
        /// <param name="configuration">The current configuration</param>
        public Startup(IConfiguration configuration, IWebHostEnvironment env)
        {
            Configuration = configuration;
        }

        public void ConfigureServices(IServiceCollection services)
        {
            services.AddExceptionHandler<GlobalExceptionHandler>();
            services.AddProblemDetails();

            services
               .AddControllersWithViews(options => options.Conventions.Add(new CommaSeparatedQueryStringConvention()))
               .AddControllersAsServices()
               .AddNewtonsoftJson(options =>
               {
                   options.SerializerSettings.ReferenceLoopHandling = Newtonsoft.Json.ReferenceLoopHandling.Ignore;
               });

            services.AddHttpContextAccessor();

            services
                .AddFluentValidationAutoValidation()
                .AddFluentValidationClientsideAdapters();

            AppContext.SetSwitch("Npgsql.DisableDateTimeInfinityConversions", true);
            services.AddDbContext<ExternalDbContext>(options =>
            {
                options.UseNpgsql(Configuration.GetConnectionString("DefaultConnection"));
                options.UseSnakeCaseNamingConvention();
            });

            // Register RabbitMq
            services.AddMassTransit(x =>
            {
                x.SetEndpointNameFormatter(new KebabCaseEndpointNameFormatter(Configuration["RabbitMq:Prefix"], false));
                x.UsingRabbitMq((context, config) =>
                {
                    config.Host(Configuration["RabbitMq:Host"], "/", h =>
                    {
                        h.Username(Configuration["RabbitMq:UserName"]);
                        h.Password(Configuration["RabbitMq:Password"]);
                    });

                    config.ConfigureEndpoints(context);
                    config.Message<ReceiveNibQueueItem>(m =>
                    {
                        m.SetEntityName(Configuration["RabbitMq:Prefix"] + "-receive-nib-queue-item");
                    });

                    config.Publish<ReceiveNibQueueItem>(p =>
                    {
                        p.Durable = true;
                        p.AutoDelete = false;
                    });
                });
            });

            // Register security handlers here
            services.AddSingleton<IAuthorizationHandler, HasClaimsHandler>();

            // Register services here            
            services.AddTransient<UserResolverService, UserResolverService>();
            services.AddTransient<IStorageService, FileStorageService>();
            services.AddTransient<ISimponiService, SimponiService>();
            services.AddHttpClient<IOssService, KemenhubOssService>().AddAutomaticDecompression();
            services.AddHttpClient<IWhatsappService, QontakService>().AddAutomaticDecompression();
            //services.AddHttpClient<ISimponiService, SimponiWso2Service>();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "External API", Version = "v1" });
            });

            services.AddResponseCompression();
            services.AddHealthChecks();
            services.AddHttpLogging(options =>
            {
                options.LoggingFields = HttpLoggingFields.All;
                options.RequestBodyLogLimit = 409600000;
            });
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            app.UseMiddleware<EnableRequestRewindMiddleware>();
            app.UsePathBase(Configuration["BasePath"]);
            app.UseExceptionHandler();
            app.UseSecurityHeaders(SecurityHeadersHelper.Configure(app, env));

            if (env.IsDevelopment())
            {
                app.UseCors(options =>
                {
                    options.SetIsOriginAllowed(origin => true);
                    options.AllowAnyHeader();
                    options.AllowAnyMethod();
                    options.AllowCredentials();
                });
            }
            else
            {
                app.UseCors(options =>
                {
                    options.SetIsOriginAllowedToAllowWildcardSubdomains();
                    options.WithOrigins(Configuration.GetSection("Cors:AllowOrigins").Get<string[]>());
                    options.AllowAnyHeader();
                    options.AllowAnyMethod();
                    options.AllowCredentials();
                });
            }

            app.UseStaticFiles();
            app.UseRouting();
            app.UseAuthentication();
            app.UseAuthorization();
            app.UseResponseCompression();
            app.UseHttpLogging();

            if (env.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI(c =>
                {
                    c.SwaggerEndpoint("/swagger/v1/swagger.json", "External API V1");
                });
            }

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllerRoute(
                    name: "default",
                    pattern: "{controller}/{action=Index}/{id?}");
            });

            app.UseHealthChecks("/healthz");
        }
    }
}
