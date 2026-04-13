using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Exceptions;
using Model.Camunda;
using Newtonsoft.Json;
using ServiceSehati.Helpers;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class TasklistService : ITasklistService
    {
        private readonly HttpClient client;
        private readonly string host;
        private readonly TasklistKeycloakService tasklistKeycloakService;
        private readonly TasklistKeycloakToken tasklistKeycloakToken;
        private readonly ILogger<TasklistService> logger;

        public TasklistService(
            HttpClient client,
            IConfiguration configuration,
            ILogger<TasklistService> logger,
            TasklistKeycloakService tasklistKeycloakService,
            TasklistKeycloakToken tasklistKeycloakToken
        )
        {
            host = configuration["Tasklist:Host"];
            this.client = client;            
            this.tasklistKeycloakService = tasklistKeycloakService;
            this.tasklistKeycloakToken = tasklistKeycloakToken;
            this.logger = logger;
        }

        public async Task<List<TaskSearchResponseDto>> Search(TaskSearchRequestDto searchRequest)
        {
            if (tasklistKeycloakToken.IsExpired())
                await tasklistKeycloakService.Login();

            var url = new Url($"{host}").AppendPathSegments("v1", "tasks", "search");

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri());
            request.Content = new StringContent(JsonConvert.SerializeObject(searchRequest), Encoding.UTF8, "application/json");
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", tasklistKeycloakToken.Token);
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("gzip"));

            var response = await client.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();

            try
            {
                return JsonConvert.DeserializeObject<List<TaskSearchResponseDto>>(responseString);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Error Deserializing TaskSearchResponse: {@Message} with response: {@Response}", ex.Message, responseString);
                throw;
            }            
        }

        public async Task<TaskResponseDto> Complete(string taskId, TaskCompleteRequestDto completeRequest)
        {
            if (tasklistKeycloakToken.IsExpired())
                await tasklistKeycloakService.Login();

            var url = new Url($"{host}").AppendPathSegments("v1", "tasks", taskId, "complete");

            var request = new HttpRequestMessage(HttpMethod.Patch, url.ToUri());
            request.Content = new StringContent(JsonConvert.SerializeObject(completeRequest), Encoding.UTF8, "application/json");
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", tasklistKeycloakToken.Token);

            var response = await client.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                if (responseString.TryParseJson<Dictionary<string, object>>(out var error))
                {
                    if (error.TryGetValue("message", out var errorMessage))
                        throw new BadRequestException(errorMessage.ToString());
                }
                throw new BadRequestException("Camunda Internal Server Error.");
            }

            return JsonConvert.DeserializeObject<TaskResponseDto>(responseString);
        }

        public async Task<TaskResponseDto> Get(string taskId)
        {
            if (tasklistKeycloakToken.IsExpired())
                await tasklistKeycloakService.Login();

            var url = new Url($"{host}").AppendPathSegments("v1", "tasks", taskId);

            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", tasklistKeycloakToken.Token);

            var response = await client.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                if (responseString.TryParseJson<Dictionary<string, object>>(out var error))
                {
                    if (error.TryGetValue("message", out var errorMessage))
                        throw new BadRequestException(errorMessage.ToString());
                }
                throw new BadRequestException("Camunda Internal Server Error.");
            }

            return JsonConvert.DeserializeObject<TaskResponseDto>(responseString);
        }
    }
}
