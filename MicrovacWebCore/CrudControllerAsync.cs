using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net.Http;
using System.Threading.Tasks;

namespace MicrovacWebCore
{
    public class CrudControllerAsync<TModel, TId> : ReadOnlyControllerAsync<TModel, TId>
        where TModel : class, IModel<TId>, new()
    {
        public CrudControllerAsync(DbContext dbContext) : base(dbContext)
        {
        }

        [HttpPost]
        public virtual async Task<TId> PostAsync([FromBody] TModel model)
        {
            dbSet.Add(model);
            await dbContext.SaveChangesAsync();
            return model.Id;
        }

        [HttpPut]
        public virtual async Task<TId> PutAsync([FromBody] TModel model)
        {
            dbContext.Entry(model).State = EntityState.Modified;
            await dbContext.SaveChangesAsync();
            return model.Id;
        }

        [HttpDelete("{id}")]
        public virtual async Task<TId> DeleteAsync(TId id)
        {
            var model = new TModel { Id = id };
            dbContext.Remove(model);
            await dbContext.SaveChangesAsync();
            return model.Id;
        }        
    }
}