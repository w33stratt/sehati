using Microsoft.Extensions.DependencyInjection;
using MicrovacWebCore;
using Model;
using Model.Interfaces;
using Model.Layanan;
using ServiceSehati.Services.Base;
using ServiceSehati.Services.Interfaces;
using System;

namespace ServiceSehati.Services.Factories;

public class LayananPaymentServiceFactory
{
	private readonly IServiceProvider serviceProvider;

	public LayananPaymentServiceFactory(IServiceProvider serviceProvider)
	{
		this.serviceProvider = serviceProvider;
	}

	public ILayananPaymentService<TModel, TBillingEntity> Create<TModel, TBillingEntity>(LayananType type)
		where TModel : class, IModel<long>, IHasPayment, IHasCompany, IHasBillings<TModel, TBillingEntity>, new()
		where TBillingEntity : class, IModel<long>, ILayananBilling<TModel, long>
	{
		{
			ILayananPaymentService<TModel, TBillingEntity> result;
			switch (type)
			{
				default:
					result = serviceProvider.GetRequiredService<BaseLayananPaymentService<TModel, TBillingEntity>>();
					result.LayananType = type;
					break;
			}
			return result;
		}
	}
}
