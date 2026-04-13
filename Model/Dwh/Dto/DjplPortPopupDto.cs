using System.Collections.Generic;

namespace Model.Dwh.Dto;
public class DjplPortPopupDto : DjplPort
{
    public string SatuanKerjaName { get; set; }
    public int VesselArrivalCount { get; set; }
    public int VesselDepartureCount { get; set; }
    public int VesselInPortCount { get; set; }
}
