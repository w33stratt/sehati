using FluentValidation.AspNetCore;
using MassTransit;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using MicrovacWebCore.Helpers;
using Model;
using Model.Oss.MessageQueue;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.MessageQueues;
using ServiceSehati.Security;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using ServiceSehati.Storage;
using System;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati
{
    public class Startup
    {
        private readonly IConfiguration Configuration;

        /// <summary>
        /// Default constructor.
        /// </summary>
        /// <param name="configuration">The current configuration</param>
        public Startup(IConfiguration configuration)
        {
            Configuration = configuration;
        }

        public void ConfigureServices(IServiceCollection services)
        {
            services.AddExceptionHandler<SehatiGlobalExceptionHandler>();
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
            services.AddDbContext<SehatiDbContext>(options =>
            {
                options.UseNpgsql(Configuration.GetConnectionString("DefaultConnection"));
                options.UseSnakeCaseNamingConvention();
            });

            services.AddIdentity<SehatiUser, IdentityRole>(ConfigureIdentity)
               .AddEntityFrameworkStores<SehatiDbContext>()
               .AddDefaultTokenProviders();

            services
               .AddAuthentication(options =>
               {
                   options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                   options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
               })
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
               });

            services.Configure<TokenAuthOption>(Configuration.GetSection("Security"));
            services.AddSingleton<SehatiJwtGeneratorService>();

            services.AddAuthorization(Policies.AddPolicies);
            services.AddAuthorization(TersusPolicies.AddPolicies);
            services.AddAuthorization(TuksPolicies.AddPolicies);
            services.AddAuthorization(SiukakPolicies.AddPolicies);
            services.AddAuthorization(KerjaKerukPolicies.AddPolicies);
            services.AddAuthorization(KerjaReklamasiPolicies.AddPolicies);
            services.AddAuthorization(KerjaKerukReklamasiPolicies.AddPolicies);
            services.AddAuthorization(PemanfaatanGarisPantaiPolicies.AddPolicies);
            services.AddAuthorization(RsoPolicies.AddPolicies);
            services.AddAuthorization(PembangunanInstalasiPerairanPolicies.AddPolicies);
            services.AddAuthorization(PembongkaranInstalasiPerairanPolicies.AddPolicies);
            services.AddAuthorization(SuttPolicies.AddPolicies);
            services.AddAuthorization(PemanfaatanInstalasiPerairanPolicies.AddPolicies);
            services.AddAuthorization(SalvagePolicies.AddPolicies);
            services.AddAuthorization(EblankoPolicies.AddPolicies);
            services.AddAuthorization(PassengerVesselVoyagePolicies.AddPolicies);
            services.AddSehatiSecurityHandlers();

            // Register camunda services here            
            services.AddScoped<ZeebeKeycloakTokenProvider, ZeebeKeycloakTokenProvider>();
            services.AddHttpClient<ZeebeKeycloakService, ZeebeKeycloakService>();
            services.AddHttpClient<TasklistKeycloakService, TasklistKeycloakService>();
            services.AddHttpClient<IZeebeService, ZeebeService>();
            services.AddHttpClient<ITasklistService, TasklistService>().AddAutomaticDecompression();

            // Register services here            
            services.AddScoped<UserResolverService, UserResolverService>();
            services.AddScoped<IStorageService, FileStorageService>();
            services.AddSingleton<MimeDetectiveService, MimeDetectiveService>();
            services.AddHttpClient<ICaptchaService, RecaptchaService>();
            services.AddHttpClient<DjplKeycloakService, DjplKeycloakService>();
            services.AddHttpClient<IDocumentService, SehatiDocumentService>().AddAutomaticDecompression();
            services.AddHttpClient<ISimponiService, SehatiExternalSimponiService>().AddAutomaticDecompression();
            services.AddHttpClient<IOssService, SehatiExternalOssService>().AddAutomaticDecompression();
            services.AddHttpClient<IWhatsappService, SehatiExternalWhatsappService>().AddAutomaticDecompression();
            services.AddHttpClient<IJobService, SehatiJobService>();

            services.AddSingleton<TasklistKeycloakToken, TasklistKeycloakToken>();
            services.AddSingleton<ZeebeKeycloakToken, ZeebeKeycloakToken>();

            // Register Whatsapp settings
            services.Configure<WhatsappSettings>(Configuration.GetSection("Whatsapp"));

            services.AddSehatiServices();

            // Register MediatR
            services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<Startup>());

            // Register RabbitMq
            services.AddMassTransit(x =>
            {
                x.SetEndpointNameFormatter(new KebabCaseEndpointNameFormatter(Configuration["RabbitMq:Prefix"], false));
                x.AddConsumer<ReceiveNibConsumer>()
                   .Endpoint(e =>
                   {
                       e.ConcurrentMessageLimit = 1;
                   });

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

                    config.UseMessageRetry(r => r.Interval(2016, TimeSpan.FromSeconds(300))); // 7 days worth of retry
                });
            });

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "Sehati API", Version = "v1" });
                c.CustomSchemaIds(type => type.ToString());
            });

            services.AddResponseCompression();
            services.AddHealthChecks();
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            app.UsePathBase(Configuration["BasePath"]);
            app.UseExceptionHandler();
            app.UseSecurityHeaders(SecurityHeadersHelper.Configure(env));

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
                    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Sehati API V1");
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

        private void ConfigureIdentity(IdentityOptions options)
        {
            //options.SignIn.RequireConfirmedAccount = true;
            options.Tokens.PasswordResetTokenProvider = TokenOptions.DefaultPhoneProvider;

            // Password settings
            options.Password = IdentityHelper.GetPasswordOptions();

            // User settings
            options.User.AllowedUserNameCharacters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._@+";
            options.User.RequireUniqueEmail = false;

            //// Lockout settings
            //options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
            //options.Lockout.MaxFailedAccessAttempts = 5;
        }
    }
}
