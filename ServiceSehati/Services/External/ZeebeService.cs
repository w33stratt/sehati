using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Exceptions;
using Model.Camunda;
using Newtonsoft.Json;
using ServiceSehati.Helpers;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.IO;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Zeebe.Client;
using Zeebe.Client.Api.Builder;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Services
{
    public class ZeebeService : IZeebeService
    {
        private readonly string host;
		private readonly string restHost;
		private readonly IZeebeClient client;
		private readonly HttpClient httpClient;

		private readonly ILogger<ZeebeService> logger;
        private readonly ZeebeKeycloakTokenProvider zeebeKeycloakTokenProvider;

        public ZeebeService(
            IConfiguration configuration,
            ILogger<ZeebeService> logger,
			ZeebeKeycloakTokenProvider zeebeKeycloakTokenProvider,
			HttpClient httpClient)
        {
			host = configuration["Zeebe:Host"];
			restHost = configuration["Zeebe:RestHost"];

            client = ZeebeClient.Builder()
                .UseGatewayAddress(host)                
                .UseTransportEncryption()
                .UseAccessTokenSupplier(zeebeKeycloakTokenProvider)
                .Build();

            this.logger = logger;
            this.httpClient = httpClient;
            this.zeebeKeycloakTokenProvider = zeebeKeycloakTokenProvider;
        }

        public async Task<IDeployResourceResponse> Deploy(string modelFile)
        {
            var fileName = Path.Combine("Bpmn", modelFile);
            var deployment = await client
                .NewDeployCommand()
                .AddResourceFile(fileName)
                .Send();

            return deployment;
        }

        public Task<ITopology> Status()
        {
            return client.TopologyRequest().Send();
        }

        public Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId)
        {
            return StartWorkflowInstance(bpmnProcessId, null);
        }

        public async Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId, string variablesJson)
        {
            var request = client
                .NewCreateProcessInstanceCommand()
                .BpmnProcessId(bpmnProcessId)
                .LatestVersion();

            if (!string.IsNullOrWhiteSpace(variablesJson))
                request.Variables(variablesJson);

            var instance = await request
                .Send(TimeSpan.FromSeconds(30));

            return instance;
        }

        public async Task<ICancelProcessInstanceResponse> CancelWorkflowInstance(long processInstanceKey)
        {
            var instance = await client
                .NewCancelInstanceCommand(processInstanceKey)
                .Send();

            return instance;
        }

        public async Task<ISetVariablesResponse> UpdateVariables(long processInstanceKey, string variablesJson)
        {
            var response = await client
                .NewSetVariablesCommand(processInstanceKey)
                .Variables(variablesJson)
                .Send();

            return response;
        }

        public async Task<IPublishMessageResponse> SendMessage(string messageName, string correlationKey, string variablesJson)
        {
            var response = await client
                .NewPublishMessageCommand()
                .MessageName(messageName)
                .CorrelationKey(correlationKey)
                .Variables(variablesJson)
                .Send();

            return response;
		}

		public async Task Complete(string taskId, ZeebeTaskCompleteRequestDto completeRequest)
		{
            var token = await zeebeKeycloakTokenProvider.GetAccessTokenForRequestAsync();

			var url = new Url($"{restHost}").AppendPathSegments("v1", "user-tasks", taskId, "completion");

			var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri());
			request.Content = new StringContent(JsonConvert.SerializeObject(completeRequest), Encoding.UTF8, "application/json");
			request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);

			var response = await httpClient.SendAsync(request);
			var responseString = await response.Content.ReadAsStringAsync();

			if (!response.IsSuccessStatusCode)
			{
				if (responseString.TryParseJson<Dictionary<string, object>>(out var error))
				{
					if (error.TryGetValue("detail", out var errorMessage))
						throw new BadRequestException(errorMessage.ToString());
				}
				throw new BadRequestException("Camunda Internal Server Error.");
			}
		}
	}

    public class ZeebeKeycloakTokenProvider : IAccessTokenSupplier
    {
        private readonly ZeebeKeycloakService zeebeKeycloakService;
        private readonly ZeebeKeycloakToken keycloakToken;

        public ZeebeKeycloakTokenProvider(
            ZeebeKeycloakService zeebeKeycloakService,
            ZeebeKeycloakToken keycloakToken
            )
        {
            this.zeebeKeycloakService = zeebeKeycloakService;
            this.keycloakToken = keycloakToken;
        }

        public async Task<string> GetAccessTokenForRequestAsync(string authUri = null, CancellationToken cancellationToken = default)
        {
            if (keycloakToken.IsExpired())
                await zeebeKeycloakService.Login();

            return keycloakToken.Token;
        }
    }
}
