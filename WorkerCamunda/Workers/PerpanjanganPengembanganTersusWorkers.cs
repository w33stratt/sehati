using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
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
    [JobType(PerpanjanganPengembanganTersusTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganPengembanganTersusGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengembanganTersusGenerateBillingWorker> logger;
        private readonly PerpanjanganPengembanganTersusService perpanjanganPengembanganTersusService;

        public PerpanjanganPengembanganTersusGenerateBillingWorker(
            ILogger<PerpanjanganPengembanganTersusGenerateBillingWorker> logger,
            PerpanjanganPengembanganTersusService perpanjanganPengembanganTersusService
        )
        {
            this.logger = logger;
            this.perpanjanganPengembanganTersusService = perpanjanganPengembanganTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

            try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
                var billing = await perpanjanganPengembanganTersusService.GenerateBillingAsync(variables.PerpanjanganPengembanganTersusId, isManual);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPengembangan] Generate billing worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengembanganTersusId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganPengembanganTersusTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganPengembanganTersusGenerateInvoiceWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengembanganTersusGenerateInvoiceWorker> logger;
        private readonly PerpanjanganPengembanganTersusService perpanjanganPengembanganTersusService;

        public PerpanjanganPengembanganTersusGenerateInvoiceWorker(
            ILogger<PerpanjanganPengembanganTersusGenerateInvoiceWorker> logger,
            PerpanjanganPengembanganTersusService perpanjanganPengembanganTersusService)
        {
            this.logger = logger;
            this.perpanjanganPengembanganTersusService = perpanjanganPengembanganTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
                await perpanjanganPengembanganTersusService.GenerateInvoiceAsync(variables.PerpanjanganPengembanganTersusId, variables.BillingId);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPengembangan] Generate invoice worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengembanganTersusId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganPengembanganTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PerpanjanganPengembanganTersusGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengembanganTersusGenerateReceiptWorker> logger;
        private readonly PerpanjanganPengembanganTersusService perpanjanganPengembanganTersusService;

        public PerpanjanganPengembanganTersusGenerateReceiptWorker(
            ILogger<PerpanjanganPengembanganTersusGenerateReceiptWorker> logger,
            PerpanjanganPengembanganTersusService perpanjanganPengembanganTersusService)
        {
            this.logger = logger;
            this.perpanjanganPengembanganTersusService = perpanjanganPengembanganTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await perpanjanganPengembanganTersusService.GenerateReceiptAsync(variables.PerpanjanganPengembanganTersusId);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPengembangan] Generate receipt worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengembanganTersusId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
