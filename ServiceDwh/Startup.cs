using FluentValidation.AspNetCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using ServiceDwh.Data;
using ServiceDwh.Helpers;
using ServiceDwh.Security;
using ServiceDwh.Services;
using ServiceDwh.Storage;
using System;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;

namespace ServiceDwh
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
            services.AddAutoMapper(typeof(Startup));

            services
                .AddFluentValidationAutoValidation()
                .AddFluentValidationClientsideAdapters();

            AppContext.SetSwitch("Npgsql.DisableDateTimeInfinityConversions", true);
            services.AddDbContext<DwhDbContext>(options =>
            {
                options.UseNpgsql(Configuration.GetConnectionString("DwhConnection"));
            });

            services.Configure<ApiKeyAuthenticationOptions>("ApiKey", options => Configuration.Bind(options));

            services.AddAuthentication()
                .AddJwtBearer(options =>
                {
                    options.RequireHttpsMetadata = false;
                    options.SaveToken = true;
                    options.TokenValidationParameters = GetTokenValidationParameters();
                    options.Events = new JwtBearerEvents
                    {
                        OnMessageReceived = context =>
                        {
                            var accessToken = context.Request.Query["accessToken"];
                            context.Token = accessToken;
                            return Task.CompletedTask;
                        }
                    };
                })
                .AddScheme<ApiKeyAuthenticationOptions, ApiKeyAuthenticationHandler>("ApiKey", null); 

            services.AddAuthorization(Policies.AddPolicies);

            // Register security handlers here
            services.AddSingleton<IAuthorizationHandler, HasClaimsAuthorizationHandler>();
            services.AddSingleton<IAuthorizationHandler, ExceptClaimsAuthorizationHandler>();

            // Register services here            
            services.AddScoped<UserResolverService, UserResolverService>();
            services.AddScoped<IStorageService, FileStorageService>();
            services.AddScoped<IEmailService, EmailService>();
            services.AddHttpClient<ICaptchaService, RecaptchaService>();
            services.AddHttpClient<DjplSeafarerCertificateService, DjplSeafarerCertificateService>();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "Dwh API", Version = "v1" });
            });

            services.AddResponseCompression();
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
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

            if (env.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI(c =>
                {
                    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Dwh API V1");
                });
            }

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllerRoute(
                    name: "default",
                    pattern: "{controller}/{action=Index}/{id?}");
            });
        }

        private TokenValidationParameters GetTokenValidationParameters()
        {
            return new TokenValidationParameters
            {
                ValidAudience = "SehatiAudience",
                ValidIssuer = "SehatiIssuer",
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = GetTokenRsaSecurityKey(),
                RequireExpirationTime = true,
                ValidateLifetime = true,
                ClockSkew = TimeSpan.FromMinutes(0)
            };
        }

        private RsaSecurityKey GetTokenRsaSecurityKey()
        {
            var publicKeyBase64Pem = Configuration["Security:PublicKey"];
            var publicKeyPem = Encoding.UTF8.GetString(Convert.FromBase64String(publicKeyBase64Pem));
            var rsa = RSA.Create(); // NOT DISPOSED BECAUSE OF CREATED ONLY ONCE
            rsa.ImportFromPem(publicKeyPem.ToCharArray());
            return new RsaSecurityKey(rsa);
        }
    }
}
