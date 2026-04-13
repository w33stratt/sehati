using MediatR;
using Model;

namespace ServiceSehati.Mediators;

public class LayananTaskEvent : INotification
{
    public string Number { get; set; }
    public string Status { get; set; }
    public LayananType? LayananType { get; set; }
    public string ApplicantId { get; set; }
    public string ApplicantType { get; set; }
    public string[] SatuanKerjaCodes { get; set; } = [];
}
