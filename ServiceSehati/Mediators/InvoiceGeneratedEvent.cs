using MediatR;
using Model;

namespace ServiceSehati.Mediators
{
    public class InvoiceGeneratedEvent : INotification
    {
        public string Number { get; set; }
        public LayananType LayananType { get; set; }
        public Company Company { get; set; }
    }
}
