using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Primitives;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;

namespace MicrovacWebCore
{
	public class ReadOnlyController<TModel, TId> : ModelController<TModel, TId>
        where TModel : class, IModel<TId>, new()
    {
        protected Dictionary<string, StringValues> Queries { get; set; } = [];

        public ReadOnlyController(DbContext dbContext) : base(dbContext)
        {
        }

        public string IdField { get; set; } = "Id";

        [HttpGet]
        public virtual IList<TModel> GetAll()
        {
            IQueryable<TModel> exp = dbSet;
            exp = ApplyQuery(exp);
            exp = ApplyPageAndSort(exp);
            return exp.ToList();
        }

        [HttpGet("count")]
        public virtual long Count()
        {
            IQueryable<TModel> exp = dbSet;
            exp = ApplyQuery(exp);
            var result = exp.LongCount();
            return result;
        }

        [HttpGet("{id}")]
        public virtual TModel Get(TId id)
        {
            IQueryable<TModel> exp;

            if (typeof(TId) == typeof(string))
                exp = dbSet.Where(IdField + "=\"" + id + "\"");
            else
                exp = dbSet.Where(IdField + "=" + id);

            exp = ApplyQuery(exp);
            var result = exp.SingleOrDefault();
            return result;
        }

        protected virtual IQueryable<TModel> ApplyQuery(IQueryable<TModel> query)
        {
            return query;
        }

        protected virtual IQueryable<TModel> ApplyPageAndSort(IQueryable<TModel> query)
        {
            var pageBegin = GetQueryString<int>("page", 1);
            var pageLength = GetQueryString<int>("perPage", 0);
            var sortFields = GetQueryString<string>("sort", IdField);

            query = Sort(query, sortFields);
            query = Page(query, pageBegin, pageLength);
            return query;
        }

        protected virtual TResult GetQueryString<TResult>(string key, TResult defaultValue = default)
        {
			var queryCollection = Queries.Count == 0 ? HttpContext.Request.Query : MergeRequestAndInternalQueries();
			return GetQueryString(key, queryCollection, defaultValue);
        }

        protected virtual TResult GetQueryString<TResult>(string key, IQueryCollection queryCollection, TResult defaultValue = default)
        {
            var results = GetQueryStrings<TResult>(key, queryCollection).ToList();
            if (results.Count == 0)
                return defaultValue;
            return results[0];
        }

        protected virtual IEnumerable<TResult> GetQueryStrings<TResult>(string key)
        {
			var queryCollection = Queries.Count == 0 ? HttpContext.Request.Query : MergeRequestAndInternalQueries();
			return GetQueryStrings<TResult>(key, queryCollection);
        }

        protected virtual IEnumerable<TResult> GetQueryStrings<TResult>(string key, IQueryCollection queryCollection)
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

        //sortFields example: Id,-Name
        protected virtual IQueryable<TModel> Sort(IQueryable<TModel> query, string sortFields)
        {
            var sortFieldsArray = sortFields.Split(',');
            var first = true;
            foreach (var sortField in sortFieldsArray)
            {
                var sortOrder = "ASC";
                var newSortField = sortField;
                if (sortField.StartsWith('-'))
                {
                    newSortField = sortField.Remove(0, 1);
                    sortOrder = "DESC";
                }

                if (first)
                    query = query.OrderBy(newSortField.Trim() + " " + sortOrder.Trim());
                else
                    query = (query as IOrderedQueryable<TModel>).ThenBy(newSortField.Trim() + " " + sortOrder.Trim());

                first = false;
            }
            return query;
        }

        protected virtual IQueryable<TModel> Page(IQueryable<TModel> query, int pageBegin, int pageLength)
        {
            if (pageBegin > 0)
                query = query.Skip((pageBegin - 1) * pageLength);
            if (pageLength > 0)
                query = query.Take(pageLength);
            return query;
        }

		protected IQueryCollection MergeRequestAndInternalQueries()
		{
			if (Queries == null)
				return HttpContext.Request.Query;

			var merged = HttpContext.Request.Query.ToDictionary()
				.Concat(Queries)
				.GroupBy(p => p.Key)
				.ToDictionary(g => g.Key, g => g.Last().Value);

			return new QueryCollection(merged);
		}
	}
}