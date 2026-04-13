using FluentValidation.AspNetCore;
using Hangfire;
using Hangfire.PostgreSql;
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
using ServiceJob.Data;
using ServiceJob.Helpers;
using ServiceJob.Jobs;
using ServiceJob.Services;
using ServiceJob.Storage;
using System;

namespace ServiceJob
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

            AppContext.SetSwitch("Npgsql.DisableDateTimeInfinityConversions", true);
			services.AddDbContext<JobDbContext>(options =>
			{
				options.UseNpgsql(Configuration.GetConnectionString("DefaultConnection"));
				options.UseSnakeCaseNamingConvention();
			});

			services.AddDbContext<SehatiDbContext>(options =>
			{
				options.UseNpgsql(Configuration.GetConnectionString("SehatiConnection"));
				options.UseSnakeCaseNamingConvention();
			});

			services
                .AddFluentValidationAutoValidation()
                .AddFluentValidationClientsideAdapters();

            // Hangfire
            services.AddHangfire(configuration => configuration
                .UseSimpleAssemblyNameTypeSerializer()
                .UseRecommendedSerializerSettings()
                .UsePostgreSqlStorage(options =>
                {
                    options.UseNpgsqlConnection(Configuration.GetConnectionString("HangfireConnection"));
                })
            );

            services.AddHangfireServer(options =>
            {
                options.WorkerCount = 10;
                options.Queues = ["simponi", "email", "default"];
            });

            // Register security handlers here
            services.AddSingleton<IAuthorizationHandler, HasClaimsHandler>();

            // Register services here            
            services.AddTransient<UserResolverService, UserResolverService>();
            services.AddTransient<IStorageService, FileStorageService>();
            services.AddTransient<IEmailService, MailKitService>();
            services.AddHttpClient<ISehatiService, SehatiService>();
            services.AddHttpClient<IExternalService, SehatiExternalService>();

            // Register job services here
            services.AddTransient<BillingStatusJob, BillingStatusJob>();
            services.AddTransient<EmailJob, EmailJob>();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "Job API", Version = "v1" });
            });

            services.AddResponseCompression();
            services.AddHealthChecks();           
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            app.UsePathBase(Configuration["BasePath"]);
            app.UseExceptionHandler();     
            app.UseSecurityHeaders(SecurityHeadersHelper.Configure(app, env));

            if (env.IsDevelopment())
            {
                app.UseHangfireDashboard();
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
                //app.UseHangfireDashboard("/hangfire", new DashboardOptions
                //{
                //    Authorization = new IDashboardAuthorizationFilter[] { new HangfireAuthorizationFilter(GetTokenValidationParameters(), "Administrator") }
                //});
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
