using Microsoft.AspNetCore.Http;
using Model.Camunda;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace ServiceSehati.Helpers
{
    public static class TaskListHelper
    {
        public static TaskSearchRequestDto ApplyTaskQuery(TaskSearchRequestDto request, IQueryCollection queries)
        {
            return ApplyTaskQuery(request, queries, [
                new TaskIncludeVariable { Name = "type", AlwaysReturnFullValue = true },
                new TaskIncludeVariable { Name = "number", AlwaysReturnFullValue = true },
                new TaskIncludeVariable { Name = "evaluator_user_ids", AlwaysReturnFullValue = true },
            ]);
        }

        public static TaskSearchRequestDto ApplyTaskQuery(TaskSearchRequestDto request, IQueryCollection queries, List<TaskIncludeVariable> includeVariables)
        {
            var taskVariables = new List<TaskVariable>();

            var taskDefinitionId = GetTaskQueryString<string>("taskDefinitionId", queries);
            if (!string.IsNullOrWhiteSpace(taskDefinitionId))
                request.TaskDefinitionId = taskDefinitionId;

            var processInstanceKey = GetTaskQueryString<string>("processInstanceKey", queries);
            if (!string.IsNullOrWhiteSpace(processInstanceKey))
                request.ProcessInstanceKey = processInstanceKey;

            var state = GetTaskQueryString<string>("state", queries);
            if (!string.IsNullOrEmpty(state))
            {
                request.State = state switch
                {
                    "CREATED" => TaskState.Created,
                    "COMPLETED" => TaskState.Completed,
                    _ => throw new NotImplementedException(),
                };
            }

            var assignee = GetTaskQueryString<string>("assignee", queries);
            if (!string.IsNullOrEmpty(assignee))
                request.Assignee = assignee;

            var assignees = GetTaskQueryStrings<string>("assignees", queries);
            if (assignees != null && assignees.Any())
                request.Assignees = assignees.ToList();

            var type = GetTaskQueryString<long?>("type", queries);
            if (type.HasValue)
                taskVariables.Add(new TaskVariable { Name = "type", Value = JsonConvert.SerializeObject(type), Operator = "eq" });

            var nib = GetTaskQueryString<string>("nib", queries);
            if (!string.IsNullOrWhiteSpace(nib))
                taskVariables.Add(new TaskVariable { Name = "nib", Value = JsonConvert.SerializeObject(nib), Operator = "eq" });

            var satkerCode = GetTaskQueryString<string>("satkerCode", queries);
            if (!string.IsNullOrWhiteSpace(satkerCode))
                taskVariables.Add(new TaskVariable { Name = "satker_code", Value = JsonConvert.SerializeObject(satkerCode), Operator = "eq" });

            var portAuthorityCode = GetTaskQueryString<string>("portAuthorityCode", queries);
            if (!string.IsNullOrWhiteSpace(portAuthorityCode))
                taskVariables.Add(new TaskVariable { Name = "port_authority_code", Value = JsonConvert.SerializeObject(portAuthorityCode), Operator = "eq" });

            var navigationDistrictCode = GetTaskQueryString<string>("navigationDistrictCode", queries);
            if (!string.IsNullOrWhiteSpace(navigationDistrictCode))
                taskVariables.Add(new TaskVariable { Name = "navigation_district_code", Value = JsonConvert.SerializeObject(navigationDistrictCode), Operator = "eq" });

            if (taskVariables.Count != 0)
                request.TaskVariables = taskVariables;

            request.IncludeVariables = includeVariables;

            return request;
        }

        public static TaskSearchRequestDto ApplyPage(TaskSearchRequestDto request, IQueryCollection queries)
        {
            var pageLength = GetTaskQueryString<int>("perPage", queries, 5000);
            var searchAfter = GetTaskQueryStrings<string>("searchAfter", queries);
            var searchBefore = GetTaskQueryStrings<string>("searchBefore", queries);

            request.PageSize = pageLength;
            if (searchAfter.Any())
                request.SearchAfter = searchAfter.ToList();
            if (searchBefore.Any())
                request.SearchBefore = searchBefore.ToList();

            return request;
        }

        public static TaskSearchRequestDto ApplySort(TaskSearchRequestDto request, IQueryCollection queries)
        {
            var sortFields = GetTaskQueryString<string>("sort", queries);
            if (string.IsNullOrWhiteSpace(sortFields))
                return request;

            var sortFieldsArray = sortFields.Split(',');
            request.Sort = [];
            foreach (var sortField in sortFieldsArray)
            {
                var sortOrder = "ASC";
                var newSortField = sortField;
                if (sortField.StartsWith('-'))
                {
                    newSortField = sortField.Remove(0, 1);
                    sortOrder = "DESC";
                }

                request.Sort.Add(new TaskSort { Field = newSortField.Trim(), Order = sortOrder.Trim() });
            }

            return request;
        }

        public static TResult GetTaskQueryString<TResult>(string key, IQueryCollection queries, TResult defaultValue = default)
        {
            var results = GetTaskQueryStrings<TResult>(key, queries).ToList();
            if (results.Count == 0)
                return defaultValue;
            return results[0];
        }

        public static IEnumerable<TResult> GetTaskQueryStrings<TResult>(string key, IQueryCollection queries)
        {
            if (queries.ContainsKey(key))
            {
                foreach (var match in queries[key])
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
