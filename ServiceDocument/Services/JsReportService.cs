using jsreport.Client;
using jsreport.Types;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Report;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using ServiceDocument.Services;
using System;
using System.IO;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class JsReportService : IReportService
    {
        private readonly string host;
        private readonly string username;
        private readonly string password;
        private readonly ILogger<JsReportService> logger;

        public JsReportService(
            IConfiguration configuration,
            ILogger<JsReportService> logger
        )
        {
            host = configuration.GetSection("JsReport").GetSection("Host").Value;
            username = configuration.GetSection("JsReport").GetSection("Username").Value;
            password = configuration.GetSection("JsReport").GetSection("Password").Value;
            this.logger = logger;
        }

        public async Task<Stream> Render(string templateName, object data, int type)
        {
            var contractResolver = new CamelCasePropertyNamesContractResolver();

            logger.LogInformation("Received render: @{TemplateName} with payload: @{Payload}", templateName,
                JsonConvert.SerializeObject(data, new JsonSerializerSettings
                {
                    ContractResolver = contractResolver
                })
            );

            var rs = new ReportingService(host, username, password)
            {
                Compression = true,
                ContractResolverForDataProperty = contractResolver
            };

            var recipe = (Recipe)Enum.ToObject(typeof(Recipe), type);
            var report = await rs.RenderAsync(new RenderRequest()
            {
                Template =
                {
                    Name = templateName,
                    Engine = Engine.Handlebars,
                    Recipe = recipe
                },
                Data = data,
            });

            return report.Content;
        }
    }
}
