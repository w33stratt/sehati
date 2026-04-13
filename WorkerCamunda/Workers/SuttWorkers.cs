using Microsoft.Extensions.Logging;
using Model.Layanan.Sutt;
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
	[JobType(SuttTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class SuttGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SuttGenerateBillingWorker> logger;
        private readonly SuttService SuttService;
        private readonly string loggerPrefix = "[PBA][SUTT]";

        public SuttGenerateBillingWorker(
            ILogger<SuttGenerateBillingWorker> logger,
            SuttService SuttService
        )
        {
            this.logger = logger;
            this.SuttService = SuttService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await SuttService.GenerateBillingAsync(variables.SuttId, isManual);				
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

                logger.LogError(ex, "{@LoggerPrefix} Generate billing worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SuttId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(SuttTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class SuttGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<SuttGenerateInvoiceWorker> logger;
		private readonly SuttService SuttService;
        private readonly string loggerPrefix = "[PBA][SUTT]";

        public SuttGenerateInvoiceWorker(
            ILogger<SuttGenerateInvoiceWorker> logger,
            SuttService SuttService)
        {
            this.logger = logger;
            this.SuttService = SuttService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await SuttService.GenerateInvoiceAsync(variables.SuttId, variables.BillingId);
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

                logger.LogError(ex, "{@LoggerPrefix} Generate invoice worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SuttId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(SuttTask.Finalize)]
    [AutoComplete(false)]
    public class SuttGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<SuttGenerateReceiptWorker> logger;
        private readonly SuttService SuttService;
        private readonly string loggerPrefix = "[PBA][SUTT]";

        public SuttGenerateReceiptWorker(
            ILogger<SuttGenerateReceiptWorker> logger,
            SuttService SuttService)
        {
            this.logger = logger;
            this.SuttService = SuttService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await SuttService.GenerateReceiptAsync(variables.SuttId);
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

                logger.LogError(ex, "{@LoggerPrefix} Generate receipt worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long SuttId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
