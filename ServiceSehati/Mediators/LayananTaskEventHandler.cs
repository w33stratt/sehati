using MediatR;
using Model.Task;
using ServiceSehati.Services.Interfaces;
using System.Threading;
using System.Threading.Tasks;

namespace ServiceSehati.Mediators;

public class LayananTaskEventHandler : INotificationHandler<LayananTaskEvent>
{
    private readonly ILayananTaskService layananTaskService;

    public LayananTaskEventHandler(
        ILayananTaskService layananTaskService 
        )
    {
        this.layananTaskService = layananTaskService;
    }
    // ((int)BeritaAcaraPembangunanTersusStatus.Submitted).ToString()
    public async Task Handle(LayananTaskEvent nEvent, CancellationToken cancellationToken)
    {
        await this.layananTaskService.SendTaskAsync(new LayananTask
        {
            Number = nEvent.Number,
            Status = nEvent.Status,
            LayananType = ((int?)nEvent.LayananType)?.ToString(),
            ApplicantId = nEvent.ApplicantId,
            ApplicantType = nEvent.ApplicantType,
            SatuanKerjaCodes = nEvent.SatuanKerjaCodes,
        });
    }
}
