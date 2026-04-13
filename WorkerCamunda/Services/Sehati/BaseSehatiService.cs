using Flurl;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Common.Dto;
using Newtonsoft.Json;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace WorkerCamunda.Services.Sehati
{
    public class BaseSehatiService
    {
        protected readonly HttpClient httpClient;
        protected readonly string host;
        protected readonly string username;
        protected readonly string password;
        protected readonly string apiKey;

        public BaseSehatiService(
            IConfiguration configuration,
            HttpClient httpClient
        )
        {
            host = configuration["ServiceSehati:Host"];
            username = configuration["ServiceSehati:Username"];
            password = configuration["ServiceSehati:Password"];
            apiKey = configuration["ServiceSehati:ApiKey"];

            this.httpClient = httpClient;
        }

        public async Task LoginAsync()
        {
            var url = new Url(host)
                .AppendPathSegments("api", "v1", "account", "login", "service");

            var content = new StringContent(
                JsonConvert.SerializeObject(new LoginDto
                {
                    UserName = username,
                    Password = password,
                    RememberMe = true
                }),
                Encoding.UTF8,
                "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            
            var loginDto = JsonConvert.DeserializeObject<LoginResponseDto>(responseString);
            var sehatiToken = SehatiToken.Instance;
            sehatiToken.Token = loginDto.Data.AccessToken;
        }

        protected async Task<string> GetAccessTokenAsync()
        {
            var sehatiToken = SehatiToken.Instance;
            if (sehatiToken.IsExpired())
                await LoginAsync();

            return sehatiToken.Token;
        }
    }
}
