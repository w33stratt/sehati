using Microsoft.Extensions.Logging;
using Model.Layanan.RSO;
using System;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading;
using System.Threading.Tasks;
using WorkerCamunda.Services.Sehati;
using Zeebe.Client.Accelerator.Abstractions;
using Zeebe.Client.Accelerator.Attributes;

namespace WorkerCamunda.Workers
{
    [JobType(RsoTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class RsoGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<RsoGenerateBillingWorker> logger;
        private readonly RsoService rsoService;

        public RsoGenerateBillingWorker(
            ILogger<RsoGenerateBillingWorker> logger,
            RsoService rsoService
        )
        {
            this.logger = logger;
            this.rsoService = rsoService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

            try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
                var billing = await rsoService.GenerateBillingAsync(variables.RsoId, isManual);
                var outputVariables = new GenerateBillingOutputVariableDto { BillingId = billing.Id };
                var outputVariablesJson = JsonSerializer.Serialize(outputVariables);

                await job.GetClient()
                    .NewCompleteJobCommand(job.Key)
                    .Variables(outputVariablesJson)
                    .Send(cancellationToken);
            }
            catch (Exception ex)
            {
                var retryTimeout = TimeSpan.FromSeconds(30);
                await job.GetClient()
                    .NewFailCommand(job.Key)
                    .Retries(job.Retries - 1)
                    .RetryBackOff(retryTimeout)
                    .Send(cancellationToken);

                logger.LogError(ex, "[RSO] Generate billing worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long RsoId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(RsoTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class RsoGenerateInvoiceWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<RsoGenerateInvoiceWorker> logger;
        private readonly RsoService rsoService;

        public RsoGenerateInvoiceWorker(
            ILogger<RsoGenerateInvoiceWorker> logger,
            RsoService rsoService)
        {
            this.logger = logger;
            this.rsoService = rsoService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
                await rsoService.GenerateInvoiceAsync(variables.RsoId, variables.BillingId);
                var outputVariables = new GenerateInvoiceOutputVariableDto();
                var outputVariablesJson = JsonSerializer.Serialize(outputVariables);

                await job.GetClient()
                    .NewCompleteJobCommand(job.Key)
                    .Variables(outputVariablesJson)
                    .Send(cancellationToken);
            }
            catch (Exception ex)
            {
                var retryTimeout = TimeSpan.FromSeconds(30);
                await job.GetClient()
                    .NewFailCommand(job.Key)
                    .Retries(job.Retries - 1)
                    .RetryBackOff(retryTimeout)
                    .Send(cancellationToken);

                logger.LogError(ex, "[RSO] Generate invoice worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long RsoId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(RsoTask.Finalize)]
    [AutoComplete(false)]
    public class RsoGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<RsoGenerateReceiptWorker> logger;
        private readonly RsoService rsoService;

        public RsoGenerateReceiptWorker(
            ILogger<RsoGenerateReceiptWorker> logger,
            RsoService rsoService)
        {
            this.logger = logger;
            this.rsoService = rsoService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await rsoService.GenerateReceiptAsync(variables.RsoId);
                var outputVariables = new GenerateReceiptOutputVariableDto();
                var outputVariablesJson = JsonSerializer.Serialize(outputVariables);

                await job.GetClient()
                    .NewCompleteJobCommand(job.Key)
                    .Variables(outputVariablesJson)
                    .Send(cancellationToken);
            }
            catch (Exception ex)
            {
                var retryTimeout = TimeSpan.FromSeconds(30);
                await job.GetClient()
                    .NewFailCommand(job.Key)
                    .Retries(job.Retries - 1)
                    .RetryBackOff(retryTimeout)
                    .Send(cancellationToken);

                logger.LogError(ex, "[RSO] Generate receipt worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long RsoId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
