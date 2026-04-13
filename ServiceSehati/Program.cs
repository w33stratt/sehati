using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Serilog;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using System;

namespace ServiceSehati
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT");

            // Build configuration
            var configuration = new ConfigurationBuilder()
                .AddJsonFile("appsettings.json", optional: false, reloadOnChange: false)
                .AddJsonFile($"appsettings.{environment}.json", optional: true, reloadOnChange: false)
                .AddEnvironmentVariables()
                .Build();

            Log.Logger = LogConfigurationHelper.GetConfiguration(configuration);

            try
            {
                Log.Information("Starting up");
                var host = CreateHostBuilder(args).Build();               

                var isDevelopment = environment == Environments.Development;
                if (isDevelopment)
                {
                    using (var scope = host.Services.CreateScope())
                    {
                        DbInitializer.InitializeAsync(scope.ServiceProvider).Wait();
                    }
                }                

                host.Run();
            }
            catch (Exception ex)
            {
                Log.Fatal(ex, "Application start-up failed");
            }
            finally
            {
                Log.CloseAndFlush();
            }
        }

        public static IHostBuilder CreateHostBuilder(string[] args) =>
              Host.CreateDefaultBuilder(args)
                    .UseSerilog()                    
                    .ConfigureWebHostDefaults(webBuilder =>
                    {
                        webBuilder
                            .UseStartup<Startup>()
                            .ConfigureKestrel((context, options) =>
                            {
                                options.Limits.MaxRequestBodySize = 52428800;
                            })
                            .UseUrls("http://0.0.0.0:5050/");                       
                    });
    }
}
