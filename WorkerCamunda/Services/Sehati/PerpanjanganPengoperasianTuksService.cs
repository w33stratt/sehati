using Flurl;
using Microsoft.Extensions.Configuration;
using Model;
using Newtonsoft.Json;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;

namespace WorkerCamunda.Services.Sehati
{
    public class PerpanjanganPengoperasianTersusService : BaseSehatiService
    {
        public PerpanjanganPengoperasianTersusService(
            IConfiguration configuration,
            HttpClient httpClient
        ) : base(configuration, httpClient)
        {
        }

        public async Task<SimponiBilling> GenerateBillingAsync(long perpanjanganPengoperasianTersusId, bool isManual)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/tersus/perpanjangan/pengoperasian", perpanjanganPengoperasianTersusId, "billing", "generate")
                .AppendQueryParam("isManual", isManual);

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<SimponiBilling>(responseString);
        }

        public async Task GenerateInvoiceAsync(long perpanjanganPengoperasianTersusId, long? billingId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/tersus/perpanjangan/pengoperasian", perpanjanganPengoperasianTersusId, "invoice", "generate");

            if (billingId.HasValue)
                url.AppendQueryParam("billingId", billingId.Value);

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }

        public async Task GenerateReceiptAsync(long perpanjanganPengoperasianTersusId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/tersus/perpanjangan/pengoperasian", perpanjanganPengoperasianTersusId, "receipt", "generate");

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }

        public async Task RejectAsync(long perpanjanganPengoperasianTersusId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/tersus/perpanjangan/pengoperasian", perpanjanganPengoperasianTersusId, "reject");

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }
    }
}
