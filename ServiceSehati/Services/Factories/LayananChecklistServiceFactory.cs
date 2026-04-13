using Microsoft.Extensions.DependencyInjection;
using MicrovacWebCore;
using Model;
using Model.Common;
using Model.Layanan;
using ServiceSehati.Services.Base;
using ServiceSehati.Services.Interfaces;
using System;

namespace ServiceSehati.Services.Factories;
public class LayananChecklistServiceFactory
{
    private readonly IServiceProvider serviceProvider;

    public LayananChecklistServiceFactory(IServiceProvider serviceProvider)
    {
        this.serviceProvider = serviceProvider;
    }

    public ILayananChecklistService<TModel, TLayananChecklist> Create<TModel, TLayananChecklist>(LayananType type)
        where TModel : class, IModel<long>, new()
        where TLayananChecklist : class, IModel<long>, IAuditableEntity, ILayananChecklist<TModel, long>, new()
    {
        ILayananChecklistService<TModel, TLayananChecklist> result;

        switch (type)
        {
            default:
                result = serviceProvider.GetRequiredService<BaseLayananChecklistService<TModel, TLayananChecklist>>();
                result.LayananType = type;
                return result;
        }
    }
}
