using Flurl;
using Microsoft.Extensions.Configuration;
using Model;
using Newtonsoft.Json;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;

namespace WorkerCamunda.Services.Sehati
{
    public class SiukakService : BaseSehatiService
    {
        public SiukakService(
            IConfiguration configuration,
            HttpClient httpClient
        ) : base(configuration, httpClient)
        {
        }

        public async Task<SimponiBilling> GenerateEvaluationBillingAsync(long siukakId, bool isManual)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/siukak", siukakId, "billing", "evaluation", "generate")
                .AppendQueryParam("isManual", isManual);

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<SimponiBilling>(responseString);
        }

        public async Task GenerateEvaluationInvoiceAsync(long siukakId, long? billingId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/siukak", siukakId, "invoice", "evaluation", "generate");

            if (billingId.HasValue)
                url.AppendQueryParam("billingId", billingId.Value);

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }

        public async Task GenerateEvaluationReceiptAsync(long siukakId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/siukak", siukakId, "receipt", "evaluation", "generate");

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }

        public async Task<SimponiBilling> GenerateBillingAsync(long siukakId, bool isManual)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/siukak", siukakId, "billing", "generate")
                .AppendQueryParam("isManual", isManual);

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<SimponiBilling>(responseString);
        }

        public async Task GenerateInvoiceAsync(long siukakId, long? billingId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/siukak", siukakId, "invoice", "generate");

            if (billingId.HasValue)
                url.AppendQueryParam("billingId", billingId.Value);

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }

        public async Task GenerateReceiptAsync(long siukakId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/siukak", siukakId, "receipt", "generate");

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }
    }
}
