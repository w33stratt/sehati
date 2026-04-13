using Elastic.Channels;
using Elastic.Ingest.Elasticsearch;
using Elastic.Ingest.Elasticsearch.DataStreams;
using Elastic.Serilog.Sinks;
using Elastic.Transport;
using Microsoft.Extensions.Configuration;
using Serilog;
using Serilog.Core;
using Serilog.Filters;
using System;

namespace ServiceExternal.Helpers
{
    public static class LogConfigurationHelper
    {
        public static Logger GetConfiguration(IConfigurationRoot configuration)
        {
            var logger = new LoggerConfiguration();
            logger = GetConsoleConfiguration(logger);
            logger = GetRollingFileConfiguration(logger);
            logger = GetEnricherConfiguration(logger);
            logger = GetElasticSearchConfiguration(logger, configuration);
            return logger.CreateLogger();
        }

        private static LoggerConfiguration GetConsoleConfiguration(LoggerConfiguration logger) => logger.WriteTo.Console();

        private static LoggerConfiguration GetRollingFileConfiguration(LoggerConfiguration logger) =>
            logger
                .WriteTo.Logger(l => l
                    .MinimumLevel.Warning()
                    .WriteTo.File("./Logs/Warning-.txt", rollingInterval: RollingInterval.Day)
                )
                .WriteTo.Logger(l => l
                    .MinimumLevel.Error()
                    .WriteTo.File("./Logs/Error-.txt", rollingInterval: RollingInterval.Day)
                );

        private static LoggerConfiguration GetClassLoggerConfiguration<T>(LoggerConfiguration logger) =>
            logger
                .WriteTo.Logger(l => l
                    .Filter.ByIncludingOnly(Matching.FromSource<T>())
                    .WriteTo.File("./Logs/" + typeof(T).Name + "-{Date}.txt", rollingInterval: RollingInterval.Day)
                );

        private static LoggerConfiguration GetElasticSearchConfiguration(LoggerConfiguration logger, IConfigurationRoot configuration)
        {
            var logsConfig = configuration.GetSection("Logs");
            var elasticSearchConfig = logsConfig.GetSection("ElasticSearch");
            if (!elasticSearchConfig.Exists())
                return logger;

            var host = elasticSearchConfig.GetValue<string>("Host");
            var authentication = elasticSearchConfig.GetValue<string>("Authentication");
            var username = elasticSearchConfig.GetValue<string>("Username");
            var password = elasticSearchConfig.GetValue<string>("Password");
            var apiKey = elasticSearchConfig.GetValue<string>("ApiKey");
            var dataSet = elasticSearchConfig.GetValue<string>("DataSet");

            return logger
                .WriteTo.Elasticsearch(new[] { new Uri(host) },
                    opts =>
                    {
                        opts.DataStream = new DataStreamName("logs", dataSet, "djpl");
                        opts.BootstrapMethod = BootstrapMethod.Silent;
                        opts.ConfigureChannel = channelOpts =>
                        {
                            channelOpts.BufferOptions = new BufferOptions
                            {
                                ExportMaxConcurrency = 10
                            };
                        };
                    },
                    transport =>
                    {
                        if (string.IsNullOrEmpty(authentication))
                            return;

                        if (authentication == "Basic")
                            transport.Authentication(new BasicAuthentication(username, password));
                        else if (authentication == "ApiKey")
                            transport.Authentication(new ApiKey(apiKey));
                    },
                    restrictedToMinimumLevel: Serilog.Events.LogEventLevel.Warning);
        }

        private static LoggerConfiguration GetEnricherConfiguration(LoggerConfiguration logger)
        {
            logger
                .Enrich.FromLogContext()
                .Enrich.WithMachineName()
                .Enrich.WithCorrelationId();

            return logger;
        }
    }
}
