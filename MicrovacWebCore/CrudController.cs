using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net.Http;

namespace MicrovacWebCore
{
    public class CrudController<TModel, TId> : ReadOnlyController<TModel, TId>
        where TModel : class, IModel<TId>, new()
    {
        public CrudController(DbContext dbContext) : base(dbContext)
        {
        }

        [HttpPost]
        public virtual TId Post([FromBody] TModel model)
        {
            dbSet.Add(model);
            dbContext.SaveChanges();
            return model.Id;
        }

        [HttpPut]
        public virtual TId Put([FromBody] TModel model)
        {
            dbContext.Entry(model).State = EntityState.Modified;
            dbContext.SaveChanges();
            return model.Id;
        }

        [HttpDelete("{id}")]
        public virtual TId Delete(TId id)
        {
            var model = new TModel { Id = id };
            dbContext.Entry(model).State = EntityState.Deleted;
            dbContext.SaveChanges();
            return model.Id;
        }       
    }
}