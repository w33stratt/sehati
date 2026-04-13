using Flurl;
using Microsoft.Extensions.Configuration;
using Model;
using Newtonsoft.Json;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;

namespace WorkerCamunda.Services.Sehati
{
    public class PengoperasianTuksService : BaseSehatiService
    {
        public PengoperasianTuksService(
            IConfiguration configuration,
            HttpClient httpClient
        ) : base(configuration, httpClient)
        {
        }
        public async Task FinalizeAsync(long pengoperasianTuksId)
        {
            var url = new Url(host)
                .AppendPathSegments("api/v1/tuks/pengoperasian", pengoperasianTuksId, "finalize");

            var sehatiToken = await GetAccessTokenAsync();
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", sehatiToken);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            await response.Content.ReadAsStringAsync();
        }
    }
}
