using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;
using MicrovacWebCore.Helpers;
using System;
using WorkerCamunda.Helpers;
using WorkerCamunda.Services;
using WorkerCamunda.Services.Sehati;
using WorkerCamunda.Storage;
using Zeebe.Client.Api.Builder;
using static Zeebe.Client.Accelerator.Options.ZeebeClientAcceleratorOptions;

namespace WorkerCamunda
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

            // Register services here            
            services.AddTransient<IStorageService, FileStorageService>();

            // Register camunda services here
            services.AddSingleton<IZeebeService, ZeebeService>();
            services.AddHttpClient<ZeebeKeycloakService, ZeebeKeycloakService>();
            services.AddSingleton<IAccessTokenSupplier, ZeebeKeycloakTokenProvider>();
            services.AddSingleton<ZeebeKeycloakToken, ZeebeKeycloakToken>();

            services.BootstrapZeebeExt(options =>
            {
                options.Worker = new WorkerOptions()
                {
                    MaxJobsActive = int.Parse(Configuration["Zeebe:Worker:MaxJobsActive"]),
                    HandlerThreads = Convert.ToByte(Configuration["Zeebe:Worker:HandlerThreads"]),
                    TimeoutInMilliseconds = int.Parse(Configuration["Zeebe:Worker:TimeoutInMilliseconds"]),
                    PollIntervalInMilliseconds = int.Parse(Configuration["Zeebe:Worker:PollIntervalInMilliseconds"]),
                    PollingTimeoutInMilliseconds = int.Parse(Configuration["Zeebe:Worker:PollingTimeoutInMilliseconds"]),
                    RetryTimeoutInMilliseconds = int.Parse(Configuration["Zeebe:Worker:RetryTimeoutInMilliseconds"])
                };

                options.Client = new ClientOptions()
                {
                    Cloud = null,
                    GatewayAddress = Configuration["Zeebe:Host"]
                };

            }, typeof(Startup).Assembly);

            // # workers
            // Register sehati services here

            //TERSUS
            services.AddHttpClient<PembangunanTersusService, PembangunanTersusService>();
            services.AddHttpClient<PengembanganTersusService, PengembanganTersusService>();
            services.AddHttpClient<PengoperasianTersusService, PengoperasianTersusService>();
            services.AddHttpClient<PerpanjanganPengoperasianTersusService, PerpanjanganPengoperasianTersusService>();
            services.AddHttpClient<PerpanjanganPembangunanTersusService, PerpanjanganPembangunanTersusService>();
            services.AddHttpClient<PerpanjanganPengembanganTersusService, PerpanjanganPengembanganTersusService>();
            services.AddHttpClient<PenyesuaianTersusService, PenyesuaianTersusService>();

            //TUKS
            services.AddHttpClient<PembangunanTuksService, PembangunanTuksService>();
            services.AddHttpClient<PengoperasianTuksService, PengoperasianTuksService>();
            services.AddHttpClient<PengembanganTuksService, PengembanganTuksService>();
            services.AddHttpClient<PerpanjanganPengoperasianTuksService, PerpanjanganPengoperasianTuksService>();
            services.AddHttpClient<PerpanjanganPembangunanTuksService, PerpanjanganPembangunanTuksService>();
            services.AddHttpClient<PerpanjanganPengembanganTuksService, PerpanjanganPengembanganTuksService>();
            services.AddHttpClient<PenyesuaianTuksService, PenyesuaianTuksService>();

            services.AddHttpClient<SalvageService, SalvageService>();
            services.AddHttpClient<KerjaKerukService, KerjaKerukService>();
            services.AddHttpClient<PerpanjanganKerjaKerukService, PerpanjanganKerjaKerukService>();
            services.AddHttpClient<KerjaReklamasiService, KerjaReklamasiService>();
            services.AddHttpClient<PerpanjanganKerjaReklamasiService, PerpanjanganKerjaReklamasiService>();
            services.AddHttpClient<KerjaKerukReklamasiService, KerjaKerukReklamasiService>();
            services.AddHttpClient<PerpanjanganKerjaKerukReklamasiService, PerpanjanganKerjaKerukReklamasiService>();
            services.AddHttpClient<PembangunanInstalasiPerairanService, PembangunanInstalasiPerairanService>();
            services.AddHttpClient<PembongkaranInstalasiPerairanService, PembongkaranInstalasiPerairanService>();
            services.AddHttpClient<SuttService, SuttService>();
            services.AddHttpClient<PemanfaatanInstalasiPerairanService, PemanfaatanInstalasiPerairanService>();
            services.AddHttpClient<SiukakService, SiukakService>();
            services.AddHttpClient<RsoService, RsoService>();
            services.AddHttpClient<EblankoService, EblankoService>();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "Worker Camunda API", Version = "v1" });
            });

            services.AddHealthChecks();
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
