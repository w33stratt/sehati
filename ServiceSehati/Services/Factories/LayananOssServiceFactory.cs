using Microsoft.Extensions.DependencyInjection;
using MicrovacWebCore;
using Model;
using Model.Layanan;
using ServiceSehati.Services.Base;
using ServiceSehati.Services.Interfaces;
using System;

namespace ServiceSehati.Services.Factories;

public class LayananOssServiceFactory
{
	private readonly IServiceProvider serviceProvider;

	public LayananOssServiceFactory(IServiceProvider serviceProvider)
	{
		this.serviceProvider = serviceProvider;
	}

	public ILayananOssService<TLayananOss> Create<TLayananOss>(LayananType type)
		where TLayananOss : class, IModel<long>, ILayananOss, new()
	{
		switch (type)
		{
			default:
				return serviceProvider.GetRequiredService<BaseLayananOssService<TLayananOss>>();
		}
	}
}
