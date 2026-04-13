using MicrovacWebCore;
using MicrovacWebCore.Helpers;
using System;

namespace Model.Interfaces
{
    public interface IEsignLog<TEntity, TEntityId> : IModel<TEntityId>
        where TEntity : IModel<TEntityId>
    {
        public DateTime? LogDate { get; set; }
        public string Signer { get; set; }
        public bool Succeed { get; set; }
        public string Message { get; set; }

        [NotImported]
        public TEntity Entity { get; set; }

        [NotImported]
        public TEntityId FkEntityId { get; set; }
    }
}
