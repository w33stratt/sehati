using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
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
    [JobType(PerpanjanganPengembanganTuksTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganPengembanganTuksGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengembanganTuksGenerateBillingWorker> logger;
        private readonly PerpanjanganPengembanganTuksService perpanjanganPengembanganTuksService;

        public PerpanjanganPengembanganTuksGenerateBillingWorker(
            ILogger<PerpanjanganPengembanganTuksGenerateBillingWorker> logger,
            PerpanjanganPengembanganTuksService perpanjanganPengembanganTuksService
        )
        {
            this.logger = logger;
            this.perpanjanganPengembanganTuksService = perpanjanganPengembanganTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

            try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
                var billing = await perpanjanganPengembanganTuksService.GenerateBillingAsync(variables.PerpanjanganPengembanganTuksId, isManual);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPengembangan] Generate billing worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengembanganTuksId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganPengembanganTuksTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganPengembanganTuksGenerateInvoiceWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengembanganTuksGenerateInvoiceWorker> logger;
        private readonly PerpanjanganPengembanganTuksService perpanjanganPengembanganTuksService;

        public PerpanjanganPengembanganTuksGenerateInvoiceWorker(
            ILogger<PerpanjanganPengembanganTuksGenerateInvoiceWorker> logger,
            PerpanjanganPengembanganTuksService perpanjanganPengembanganTuksService)
        {
            this.logger = logger;
            this.perpanjanganPengembanganTuksService = perpanjanganPengembanganTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
                await perpanjanganPengembanganTuksService.GenerateInvoiceAsync(variables.PerpanjanganPengembanganTuksId, variables.BillingId);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPengembangan] Generate invoice worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengembanganTuksId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganPengembanganTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PerpanjanganPengembanganTuksGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengembanganTuksGenerateReceiptWorker> logger;
        private readonly PerpanjanganPengembanganTuksService perpanjanganPengembanganTuksService;

        public PerpanjanganPengembanganTuksGenerateReceiptWorker(
            ILogger<PerpanjanganPengembanganTuksGenerateReceiptWorker> logger,
            PerpanjanganPengembanganTuksService perpanjanganPengembanganTuksService)
        {
            this.logger = logger;
            this.perpanjanganPengembanganTuksService = perpanjanganPengembanganTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await perpanjanganPengembanganTuksService.GenerateReceiptAsync(variables.PerpanjanganPengembanganTuksId);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPengembangan] Generate receipt worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengembanganTuksId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
