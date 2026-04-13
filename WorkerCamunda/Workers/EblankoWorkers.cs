using Microsoft.Extensions.Logging;
using Model.Layanan.EBLANKO;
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
    [JobType(EblankoTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class EblankoGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<EblankoGenerateBillingWorker> logger;
        private readonly EblankoService eblankoService;

        public EblankoGenerateBillingWorker(
            ILogger<EblankoGenerateBillingWorker> logger,
            EblankoService eblankoService
        )
        {
            this.logger = logger;
            this.eblankoService = eblankoService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

            try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
                var billing = await eblankoService.GenerateBillingAsync(variables.EblankoId, isManual);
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

                logger.LogError(ex, "[EBLANKO] Generate billing worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long EblankoId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(EblankoTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class EblankoGenerateInvoiceWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<EblankoGenerateInvoiceWorker> logger;
        private readonly EblankoService eblankoService;

        public EblankoGenerateInvoiceWorker(
            ILogger<EblankoGenerateInvoiceWorker> logger,
            EblankoService eblankoService)
        {
            this.logger = logger;
            this.eblankoService = eblankoService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
                await eblankoService.GenerateInvoiceAsync(variables.EblankoId, variables.BillingId);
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

                logger.LogError(ex, "[EBLANKO] Generate invoice worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long EblankoId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(EblankoTask.GenerateReceipt)]
    [AutoComplete(false)]
    public class EblankoGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<EblankoGenerateReceiptWorker> logger;
        private readonly EblankoService eblankoService;

        public EblankoGenerateReceiptWorker(
            ILogger<EblankoGenerateReceiptWorker> logger,
            EblankoService eblankoService)
        {
            this.logger = logger;
            this.eblankoService = eblankoService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await eblankoService.GenerateReceiptAsync(variables.EblankoId);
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

                logger.LogError(ex, "[EBLANKO] Generate receipt worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long EblankoId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }   
}
