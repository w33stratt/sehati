using Microsoft.Extensions.DependencyInjection;
using MicrovacWebCore;
using Model;
using Model.Common;
using Model.Layanan;
using ServiceSehati.Services.Base;
using ServiceSehati.Services.Interfaces;
using System;

namespace ServiceSehati.Services.Factories;
public class LayananEvaluatorServiceFactory
{
	private readonly IServiceProvider serviceProvider;

	public LayananEvaluatorServiceFactory(IServiceProvider serviceProvider)
	{
		this.serviceProvider = serviceProvider;
	}

	public ILayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist> Create<TModel, TLayananEvaluator, TLayananChecklist>(LayananType type)
		where TModel : class, IModel<long>, new()
		where TLayananEvaluator : class, IModel<long>, IAuditableEntity, ILayananEvaluator<TModel, long>, new()
		where TLayananChecklist : class, IModel<long>, IAuditableEntity, ILayananChecklist<TModel, long>, new()
	{
		switch (type)
		{
			default:
				return serviceProvider.GetRequiredService<BaseLayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist>>();
		}
	}
}
