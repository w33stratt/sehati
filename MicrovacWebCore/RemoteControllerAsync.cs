using Microsoft.AspNetCore.WebUtilities;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using System.Collections.Generic;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace MicrovacWebCore
{
    public class RemoteControllerAsync<TModel, TId>
        where TModel : class, IModel<TId>, new()
    {
        private readonly HttpClient client;

        private JsonSerializerSettings serializerSettings = new JsonSerializerSettings
        {
            ContractResolver = new CamelCasePropertyNamesContractResolver()
        };

        public RemoteControllerAsync(HttpClient client)
        {
            this.client = client;
        }

        public async Task<TResult> ExecuteGet<TResult>(string path, IDictionary<string, string> queryParams = null)
        {
            var url = client.BaseAddress + "/" + path;

            if (queryParams != null)
            {
                url = QueryHelpers.AddQueryString(url, queryParams);
            }

            var response = await client.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var data = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<TResult>(data, serializerSettings);
        }

        public async Task<TResult> ExecutePost<TBody, TResult>(string path, TBody body, IDictionary<string, string> queryParams = null)
        {
            var url = client.BaseAddress + "/" + path;

            if (queryParams != null)
            {
                url = QueryHelpers.AddQueryString(url, queryParams);
            }

            var json = JsonConvert.SerializeObject(body, serializerSettings);
            var content = new StringContent(json, Encoding.UTF8, "application/json");
            var response = await client.PostAsync(url, content);
            response.EnsureSuccessStatusCode();
            var data = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<TResult>(data, serializerSettings);
        }

        public async Task<TResult> ExecuteDelete<TBody, TResult>(string path)
        {
            var url = client.BaseAddress + "/" + path;

            var response = await client.DeleteAsync(url);
            response.EnsureSuccessStatusCode();
            var data = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<TResult>(data, serializerSettings);
        }

        public async Task<TModel> GetAsync(string id)
        {
            return await ExecuteGet<TModel>($"{id}", null);
        }

        public async Task<IList<TModel>> GetAllAsync(IDictionary<string, string> queryParams = null)
        {
            return await ExecuteGet<IList<TModel>>("", queryParams);
        }
    }
}