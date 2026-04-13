using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Zeebe.Client;
using Zeebe.Client.Api.Builder;
using Zeebe.Client.Api.Responses;

namespace WorkerCamunda.Services
{
    public interface IZeebeService
    {
        public Task<IDeployResourceResponse> Deploy(string modelFile);
        public Task<ITopology> Status();
        public Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId);
        public Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId, string variablesJson);   
        public Task<ICancelProcessInstanceResponse> CancelWorkflowInstance(long processInstanceKey);        
    }   

    public class ZeebeService : IZeebeService
    {
        private readonly IZeebeClient client;
        private readonly ILogger<ZeebeService> logger;
        private readonly IConfiguration configuration;
        private readonly IAccessTokenSupplier zeebeKeycloakTokenProvider;

        public ZeebeService(
            IConfiguration configuration, 
            ILogger<ZeebeService> logger,
            IAccessTokenSupplier zeebeKeycloakTokenProvider)
        {            
            var zeebeServer = configuration["Zeebe:Host"];
            
            client = ZeebeClient.Builder()
                .UseGatewayAddress(zeebeServer)
                .UseTransportEncryption()
                .UseAccessTokenSupplier(zeebeKeycloakTokenProvider)
                .Build();

            this.configuration = configuration;
            this.logger = logger;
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
    }

    public class ZeebeKeycloakTokenProvider : IAccessTokenSupplier
    {
        private readonly ZeebeKeycloakService zeebeKeycloakService;
        private readonly ZeebeKeycloakToken zeebeKeycloakToken;
        private static readonly SemaphoreSlim semaphore = new SemaphoreSlim(1, 1);
        private static Task loginTask;

        public ZeebeKeycloakTokenProvider(
            ZeebeKeycloakService zeebeKeycloakService,
            ZeebeKeycloakToken zeebeKeycloakToken
            )
        { 
            this.zeebeKeycloakService = zeebeKeycloakService;
            this.zeebeKeycloakToken = zeebeKeycloakToken;
        }

        public async Task<string> GetAccessTokenForRequestAsync(string authUri = null, CancellationToken cancellationToken = default)
        {
            if (zeebeKeycloakToken.IsExpired())
            {
                await semaphore.WaitAsync(cancellationToken);
                try
                {
                    // Check again inside the semaphore to ensure no other thread has refreshed the token
                    if (zeebeKeycloakToken.IsExpired())
                    {
                        if (loginTask == null || loginTask.IsCompleted)
                        {
                            loginTask = zeebeKeycloakService.Login();
                        }
                        await loginTask;
                    }
                }
                finally
                {
                    semaphore.Release();
                }
            }

            return zeebeKeycloakToken.Token;
        }
    }

}
