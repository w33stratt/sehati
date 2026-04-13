using Microsoft.Extensions.Logging;
using Model.Layanan.Siukak;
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
    [JobType(SiukakTask.GenerateEvaluationBillingCode)]
    [AutoComplete(false)]
    public class SiukakGenerateEvaluationBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SiukakGenerateEvaluationBillingWorker> logger;
        private readonly SiukakService siukakService;

        public SiukakGenerateEvaluationBillingWorker(
            ILogger<SiukakGenerateEvaluationBillingWorker> logger,
            SiukakService siukakService
        )
        {
            this.logger = logger;
            this.siukakService = siukakService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateEvaluationBillingInputVariableDto>();

            try
            {
                var isManual = variables.IsEvaluationBillingManual != null && variables.IsEvaluationBillingManual.Value;
                var billing = await siukakService.GenerateEvaluationBillingAsync(variables.SiukakId, isManual);
                var outputVariables = new GenerateEvaluationBillingOutputVariableDto { BillingId = billing.Id };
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

                logger.LogError(ex, "[Siukak] Generate billing worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateEvaluationBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SiukakId { get; set; }

            [JsonPropertyName("is_evaluation_billing_manual")]
            public bool? IsEvaluationBillingManual { get; set; }
        }

        private class GenerateEvaluationBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(SiukakTask.GenerateEvaluationInvoice)]
    [AutoComplete(false)]
    public class SiukakGenerateEvaluationInvoiceWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SiukakGenerateEvaluationInvoiceWorker> logger;
        private readonly SiukakService siukakService;

        public SiukakGenerateEvaluationInvoiceWorker(
            ILogger<SiukakGenerateEvaluationInvoiceWorker> logger,
            SiukakService siukakService)
        {
            this.logger = logger;
            this.siukakService = siukakService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateEvaluationInvoiceInputVariableDto>();

            try
            {
                await siukakService.GenerateEvaluationInvoiceAsync(variables.SiukakId, variables.BillingId);
                var outputVariables = new GenerateEvaluationInvoiceOutputVariableDto();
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

                logger.LogError(ex, "[Siukak] Generate evaluation invoice worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateEvaluationInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SiukakId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateEvaluationInvoiceOutputVariableDto { }
    }

    [JobType(SiukakTask.GenerateEvaluationReceipt)]
    [AutoComplete(false)]
    public class SiukakGenerateEvaluationReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SiukakGenerateEvaluationReceiptWorker> logger;
        private readonly SiukakService siukakService;

        public SiukakGenerateEvaluationReceiptWorker(
            ILogger<SiukakGenerateEvaluationReceiptWorker> logger,
            SiukakService siukakService)
        {
            this.logger = logger;
            this.siukakService = siukakService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateEvaluationReceiptInputVariableDto>();

            try
            {
                await siukakService.GenerateEvaluationReceiptAsync(variables.SiukakId);
                var outputVariables = new GenerateEvaluationReceiptOutputVariableDto();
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

                logger.LogError(ex, "[Siukak] Generate evaluation receipt worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateEvaluationReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SiukakId { get; set; }
        }

        private class GenerateEvaluationReceiptOutputVariableDto { }
    }

    [JobType(SiukakTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class SiukakGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SiukakGenerateBillingWorker> logger;
        private readonly SiukakService siukakService;

        public SiukakGenerateBillingWorker(
            ILogger<SiukakGenerateBillingWorker> logger,
            SiukakService siukakService
        )
        {
            this.logger = logger;
            this.siukakService = siukakService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

            try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
                var billing = await siukakService.GenerateBillingAsync(variables.SiukakId, isManual);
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

                logger.LogError(ex, "[Siukak] Generate billing worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SiukakId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(SiukakTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class SiukakGenerateInvoiceWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SiukakGenerateInvoiceWorker> logger;
        private readonly SiukakService siukakService;

        public SiukakGenerateInvoiceWorker(
            ILogger<SiukakGenerateInvoiceWorker> logger,
            SiukakService siukakService)
        {
            this.logger = logger;
            this.siukakService = siukakService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
                await siukakService.GenerateInvoiceAsync(variables.SiukakId, variables.BillingId);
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

                logger.LogError(ex, "[Siukak] Generate invoice worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SiukakId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(SiukakTask.GenerateReceipt)]
    [AutoComplete(false)]
    public class SiukakGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SiukakGenerateReceiptWorker> logger;
        private readonly SiukakService siukakService;

        public SiukakGenerateReceiptWorker(
            ILogger<SiukakGenerateReceiptWorker> logger,
            SiukakService siukakService)
        {
            this.logger = logger;
            this.siukakService = siukakService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await siukakService.GenerateReceiptAsync(variables.SiukakId);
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

                logger.LogError(ex, "[Siukak] Generate receipt worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SiukakId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
