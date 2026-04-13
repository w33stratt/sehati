using MediatR;
using Model;
using System.Collections.Generic;

namespace ServiceSehati.Mediators;

public interface ILayananEvent : INotification
{
    public string Number { get; set; }
    public LayananType LayananType { get; set; }
    public Company Company { get; set; }
}

public class BaseLayananEvent : ILayananEvent
{
    public string Number { get; set; }
    public LayananType LayananType { get; set; }
    public Company Company { get; set; }
}

public class LayananSubmittedEvent : BaseLayananEvent
{
}

public class LayananApprovedEvent : BaseLayananEvent
{
}

public class LayananRevisedEvent : BaseLayananEvent
{
}

public class LayananRejectedEvent : BaseLayananEvent
{
}
