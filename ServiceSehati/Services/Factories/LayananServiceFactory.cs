using Microsoft.Extensions.DependencyInjection;
using MicrovacWebCore;
using Model;
using Model.Layanan;
using ServiceSehati.Services.Base;
using ServiceSehati.Services.Interfaces;
using System;

namespace ServiceSehati.Services.Factories;

public class LayananServiceFactory
{
	private readonly IServiceProvider serviceProvider;

	public LayananServiceFactory(IServiceProvider serviceProvider)
	{
		this.serviceProvider = serviceProvider;
	}

	public ILayananService<TModel, TStatus, TTransaction, TNote> Create<TModel, TStatus, TTransaction, TNote>(LayananType type)
		where TModel : class, IModel<long>, ICamundaModel<TStatus>, new()
		where TStatus : struct
		where TTransaction : class, ILayananTransaction<TModel, long, TStatus>, new()
		where TNote : class, ILayananNote<TModel, long, TStatus>, new()
	{
		switch (type)
		{
			default:
				return serviceProvider.GetRequiredService<BaseLayananService<TModel, TStatus, TTransaction, TNote>>();
		}
	}
}
