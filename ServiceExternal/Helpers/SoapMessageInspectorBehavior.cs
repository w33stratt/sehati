using System.Collections.Generic;
using System.ServiceModel.Channels;
using System.ServiceModel.Description;
using System.ServiceModel.Dispatcher;
using System.ServiceModel;
using System;
using Microsoft.Extensions.Logging;
using System.Net;

namespace ServiceExternal.Helpers
{
	public class SoapMessageInspectionBehavior : IClientMessageInspector, IEndpointBehavior
	{
		private readonly ILogger logger;

		public SoapMessageInspectionBehavior(ILogger logger) 
		{ 
			this.logger = logger;
		}

		public void Validate(ServiceEndpoint endpoint)
		{
		}

		public void AddBindingParameters(ServiceEndpoint endpoint, BindingParameterCollection bindingParameters)
		{
		}

		public void ApplyDispatchBehavior(ServiceEndpoint endpoint, EndpointDispatcher endpointDispatcher)
		{
		}

		public void ApplyClientBehavior(ServiceEndpoint endpoint, ClientRuntime clientRuntime)
		{
			clientRuntime.ClientMessageInspectors.Add(this);
		}

		public object BeforeSendRequest(ref Message request, IClientChannel channel)
		{
			//Write request message
			Console.WriteLine(request.ToString());
			return null;
		}

		public void AfterReceiveReply(ref Message reply, object correlationState)
		{
			// Write out http headers
			foreach (var property in reply.Properties)
			{
				if (!(property.Value is HttpResponseMessageProperty)) continue;
				var httpProperties = (HttpResponseMessageProperty)property.Value;
				foreach (var headerKey in httpProperties.Headers.AllKeys)
				{
					logger.LogInformation("{@Key}: {@Value}", headerKey, httpProperties.Headers[headerKey]);
				}
			}

			// Write result message
			logger.LogInformation("Received reply: {@Reply}", reply.ToString());
		}
	}
}
