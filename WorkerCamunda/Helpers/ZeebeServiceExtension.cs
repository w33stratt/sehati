using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using System.Reflection;
using System;
using Zeebe.Client.Accelerator.Abstractions;
using Zeebe.Client.Accelerator.Options;
using Zeebe.Client.Accelerator;
using Zeebe.Client.Accelerator.Extensions;
using Microsoft.Extensions.Logging;
using Zeebe.Client.Api.Builder;
using Microsoft.Extensions.Options;
using Zeebe.Client;
using System.Linq;
using static Zeebe.Client.Accelerator.Options.ZeebeClientAcceleratorOptions;
using WorkerCamunda.Services;

namespace WorkerCamunda.Helpers
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection BootstrapZeebeExt(this IServiceCollection services, IConfiguration namedConfigurationSection, params Assembly[] assemblies)
        {
            if (services is null)
            {
                throw new ArgumentNullException(nameof(services));
            }

            if (namedConfigurationSection is null)
            {
                throw new ArgumentNullException(nameof(namedConfigurationSection));
            }

            services
                .BootstrapZeebeExt(assemblies)
                .AddOptions<ZeebeClientAcceleratorOptions>()
                .Bind(namedConfigurationSection)
                .Validate(ValidateZeebeClientBootstrapOptionsExt);

            return services;
        }

        public static IServiceCollection BootstrapZeebeExt(this IServiceCollection services, Action<ZeebeClientAcceleratorOptions> configureOptions, params Assembly[] assemblies)
        {
            if (configureOptions is null)
            {
                throw new ArgumentNullException(nameof(configureOptions));
            }

            services
                .BootstrapZeebeExt(assemblies)
                .AddOptions<ZeebeClientAcceleratorOptions>()
                .Configure(configureOptions)
                .Validate(ValidateZeebeClientBootstrapOptionsExt);

            return services;
        }

        public static IServiceCollection BootstrapZeebeExt(this IServiceCollection services, IConfiguration namedConfigurationSection, Action<ZeebeClientAcceleratorOptions> postConfigureOptions, params Assembly[] assemblies)
        {
            if (namedConfigurationSection is null)
            {
                throw new ArgumentNullException(nameof(namedConfigurationSection));
            }

            if (postConfigureOptions is null)
            {
                throw new ArgumentNullException(nameof(postConfigureOptions));
            }

            services
                .BootstrapZeebeExt(assemblies)
                .AddOptions<ZeebeClientAcceleratorOptions>()
                .Bind(namedConfigurationSection)
                .PostConfigure(postConfigureOptions)
                .Validate(ValidateZeebeClientBootstrapOptionsExt);

            return services;
        }

        private static bool ValidateZeebeClientBootstrapOptionsExt(ZeebeClientAcceleratorOptions options)
        {
            var validator = new ZeebeClientAcceleratorOptionsValidator();
            validator.Validate(options);
            return true;
        }

        private static IServiceCollection BootstrapZeebeExt(this IServiceCollection services, params Assembly[] assemblies)
        {
            if (services == null)
                throw new ArgumentNullException(nameof(services));

            return services
                .AddScoped(typeof(IBootstrapJobHandler), typeof(ZeebeJobHandler))
                .AddSingleton(typeof(IZeebeVariablesSerializer), typeof(ZeebeVariablesSerializer))
                .AddSingleton(typeof(IZeebeVariablesDeserializer), typeof(ZeebeVariablesDeserializer))
                .AddZeebeJobHandlersExt(assemblies)
                .AddZeebeClientExt()
                .AddHostedService<ZeebeHostedService>();
        }

        private static IServiceCollection AddZeebeJobHandlersExt(this IServiceCollection services, Assembly[] assemblies)
        {
            var jobHandlerProvider = new JobHandlerInfoProvider(assemblies);
            services.AddSingleton(typeof(IJobHandlerInfoProvider), jobHandlerProvider);

            foreach (var reference in jobHandlerProvider.JobHandlerInfoCollection)
            {
                if (IsAlreadyRegistered(services, reference.Handler.ReflectedType))
                    continue;

                services.Add(new ServiceDescriptor(reference.Handler.ReflectedType, reference.Handler.ReflectedType, reference.HandlerServiceLifetime));
            }

            return services;
        }

        private static IServiceCollection AddZeebeClientExt(this IServiceCollection services)
        {
            return services
                .AddZeebeBuilders()
                .AddScoped(sp => {
                    var options = sp.GetRequiredService<IOptions<ZeebeClientAcceleratorOptions>>();
                    var builder = sp.GetRequiredService<IZeebeClientBuilder>();
                    var loggerFactory = sp.GetService<ILoggerFactory>();
                    var tokenSupplier = sp.GetService<IAccessTokenSupplier>();
                    StateBuilderExtensions.Configure(sp.GetRequiredService<IZeebeVariablesSerializer>());

                    if (loggerFactory != null)
                        builder = builder.UseLoggerFactory(loggerFactory);

                    options.Value.Client.TransportEncryption = new ClientOptions.TransportEncryptionOptions()
                    {
                        AccessTokenSupplier = tokenSupplier
                    };
                    
                    return builder
                        .Build(options.Value.Client);
                });
        }

        private static bool IsAlreadyRegistered(IServiceCollection services, Type reflectedType)
        {
            return services.Any(s => s.ServiceType == reflectedType && s.ImplementationType == reflectedType);
        }

    }
}
