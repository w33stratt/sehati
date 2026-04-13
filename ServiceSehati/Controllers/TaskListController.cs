using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Primitives;
using Model;
using Model.Camunda;
using Model.Layanan.Dto;
using Newtonsoft.Json;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/task-list")]
    [Authorize(Policy = "Bearer")]
    public class TaskListController : ControllerBase
    {
        private readonly SehatiDbContext dbContext;
        private readonly ILogger<TaskListController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly ITasklistService tasklistService;
        private readonly UserResolverService userResolverService;
        private readonly IMapper mapper;

        public TaskListController(SehatiDbContext dbContext,
            ILogger<TaskListController> logger,
            IAuthorizationService authorizationService,
            ITasklistService tasklistService,
            UserResolverService userResolverService,
            IMapper mapper)
        {
            this.dbContext = dbContext;
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.tasklistService = tasklistService;
            this.userResolverService = userResolverService;
            this.mapper = mapper;
        }

        [HttpGet("")]
        [Authorize(Policy = "ExceptCompany")]
        public async Task<IList<TaskSearchResponseCompactDto>> GetAllAsync()
        {
            var searches = await SearchAsync();
            var result = mapper.Map<List<TaskSearchResponseCompactDto>>(searches);
            return result;
        }


        [HttpGet("quantity")]
        [Authorize(Policy = "ExceptCompany")]
        public async Task<IList<TaskCountDto>> GetAllTaskQuantityAsync()
        {
            var searches = await SearchAsync();

            Dictionary<long, List<TaskSearchResponseDto>> searchDict = [];

            foreach (var search in searches)
            {
                if (search.Variables == null)
                    continue;

                var typeVariable = search.Variables.FirstOrDefault(e => e.Name == "type");
                if (typeVariable == null)
                    continue;

                var type = long.Parse(typeVariable.Value);
                if (!searchDict.TryGetValue(type, out var values))
                    searchDict.Add(type, values = []);
                values.Add(search);
            }

            var result = new List<TaskCountDto>();
            foreach (var key in searchDict.Keys)
            {
                var values = searchDict[key];

                var taskCount = new TaskCountDto
                {
                    Type = key,
                    Count = values.Count,
                    Details = values
                        .GroupBy(e => e.TaskDefinitionId)
                        .Select(e => new TaskDetailCountDto
                        {
                            Definition = e.Key,
                            Count = e.LongCount()
                        })
                        .ToList()
                };

                result.Add(taskCount);
            }

            return result;
        }

        private async Task<IList<TaskSearchResponseDto>> SearchAsync()
        {
            var state = GetQueryString<string>("state", TaskState.Created);
            var queriesDict = new Dictionary<string, StringValues>
            {
                { "state", new StringValues(state) }
            };

            var sort = GetQueryString<string>("sort");
            if (!string.IsNullOrWhiteSpace(sort))
                queriesDict.Add("sort", sort);

            var perPage = GetQueryString<int?>("perPage");
            if (perPage.HasValue)
            {
                perPage = Math.Min(perPage.Value, 50);
                queriesDict.Add("perPage", perPage.ToString());
            }

            var searchAfter = GetQueryStrings<string>("searchAfter");
            if (searchAfter.Any())
                queriesDict.Add("searchAfter", new StringValues(searchAfter.ToArray()));

            var searchBefore = GetQueryStrings<string>("searchBefore");
            if (searchBefore.Any())
                queriesDict.Add("searchBefore", new StringValues(searchBefore.ToArray()));

            List<TaskIncludeVariable> includeVariables = [
                new TaskIncludeVariable { Name = "type", AlwaysReturnFullValue = true },
                new TaskIncludeVariable { Name = "number", AlwaysReturnFullValue = true },
                new TaskIncludeVariable { Name = "evaluator_user_ids", AlwaysReturnFullValue = true },
            ];

            var satkerCode = userResolverService.GetSatuanKerjaCode();
            var isAdministrator = userResolverService.IsAdministrator();
            var assignees = userResolverService.GetRoles().Where(e => e != SehatiRole.Administrator && e != SehatiRole.AdministratorPortal).ToList();

            if (!isAdministrator && assignees.Count != 0)
                queriesDict.Add("assignees", new StringValues([.. assignees]));

            var isPortAuthorityHead = userResolverService.IsPortAuthorityHead();
            if (isPortAuthorityHead)
                queriesDict.Add("portAuthorityCode", new StringValues(satkerCode));

            var isNavigationDistrictHead = userResolverService.IsNavigationDistrictHead();
            if (isNavigationDistrictHead)
                queriesDict.Add("navigationDistrictCode", new StringValues(satkerCode));

            var searches = await SearchAsync(new QueryCollection(queriesDict), includeVariables);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
            {
                keywords = keywords.ToLower();
                searches = searches
                    .Where(e => e.Variables.Any(v => v.Name == "number" && v.Value.ToLower().Contains(keywords)
                    ))
                    .ToList();
            }

            var layananType = GetQueryString<string>("layananType");
            if (!string.IsNullOrWhiteSpace(layananType))
            {
                var layananTypeValue = Enum.Parse<LayananType>(layananType);
                searches = searches
                    .Where(e => e.Variables.Any(v => v.Name == "type" && v.Value == ((int)layananTypeValue).ToString()))
                    .ToList();
            }

            var isEvaluator = userResolverService.IsEvaluator() && !isAdministrator;
            if (isEvaluator)
            {
                var userId = userResolverService.GetNameIdentifier();
                var filteredSearches = new List<TaskSearchResponseDto>();
                foreach (var search in searches)
                {
                    var evaluatorUserIdStr = search.Variables.Where(e => e.Name == "evaluator_user_ids").Select(e => e.Value).FirstOrDefault();
                    if (!string.IsNullOrWhiteSpace(evaluatorUserIdStr))
                    {
                        var evaluatorUserIds = JsonConvert.DeserializeObject<List<string>>(evaluatorUserIdStr);
                        if (evaluatorUserIds.Contains(userId))
                            filteredSearches.Add(search);
                    }
                    else
                    {
                        filteredSearches.Add(search);
                    }
                }

                return filteredSearches;
            }

            return searches;
        }

        private async Task<IList<TaskSearchResponseDto>> SearchAsync(IQueryCollection taskQueries, List<TaskIncludeVariable> includeVariables)
        {
            var request = new TaskSearchRequestDto();
            request = TaskListHelper.ApplyTaskQuery(request, taskQueries, includeVariables);
            request = TaskListHelper.ApplySort(request, taskQueries);
            request = TaskListHelper.ApplyPage(request, taskQueries);
            var result = await tasklistService.Search(request);
            return result;
        }

        private TResult GetQueryString<TResult>(string key, TResult defaultValue = default)
        {
            var queryCollection = HttpContext.Request.Query;
            return GetQueryString(key, queryCollection, defaultValue);
        }

        private TResult GetQueryString<TResult>(string key, IQueryCollection queryCollection, TResult defaultValue = default)
        {
            var results = GetQueryStrings<TResult>(key, queryCollection).ToList();
            if (results.Count == 0)
                return defaultValue;
            return results[0];
        }

        private IEnumerable<TResult> GetQueryStrings<TResult>(string key)
        {
            var queryCollection = HttpContext.Request.Query;
            return GetQueryStrings<TResult>(key, queryCollection);
        }

        private IEnumerable<TResult> GetQueryStrings<TResult>(string key, IQueryCollection queryCollection)
        {
            if (queryCollection.ContainsKey(key))
            {
                foreach (var match in queryCollection[key])
                {
                    var type = typeof(TResult);
                    if (type.IsGenericType && type.GetGenericTypeDefinition() == typeof(Nullable<>))
                        type = type.GenericTypeArguments[0];

                    if (type.IsEnum)
                    {
                        yield return (TResult)Enum.ToObject(type, Convert.ToUInt64(match));
                    }

                    yield return (TResult)Convert.ChangeType(match, type);
                }
            }
        }
    }
}
