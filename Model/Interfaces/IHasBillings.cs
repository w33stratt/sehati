using MicrovacWebCore;
using MicrovacWebCore.Helpers;
using Model.Layanan;
using System.Collections.Generic;

namespace Model.Interfaces
{
    public interface IHasBillings<TEntity, TBillingEntity>
        where TEntity : IModel<long>
        where TBillingEntity : IModel<long>, ILayananBilling<TEntity, long>
    {
        [NotImported]
        public List<TBillingEntity> Billings { get; set; }
    }

    public interface IHasBillings<TEntity, TEntityId, TBillingEntity, TBillingEntityId>
        where TEntity : IModel<long>
        where TBillingEntity : IModel<TBillingEntityId>, ILayananBilling<TBillingEntity, TBillingEntityId>
    {
        [NotImported]
        public List<TBillingEntity> Billings { get; set; }
    }
}
