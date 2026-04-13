using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;
using MicrovacWebCore.Helpers;
using ServiceDocument.Helpers;
using ServiceDocument.Services;
using ServiceDocument.Storage;
using ServiceSehati.Services;

namespace ServiceDocument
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

            // Register services here            
            services.AddTransient<IStorageService, FileStorageService>();
            services.AddTransient<IReportService, JsReportService>();
            services.AddHttpClient<IEsignService, KemenhubEsignService>();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "Document API", Version = "v1" });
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
                    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Document API V1");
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
