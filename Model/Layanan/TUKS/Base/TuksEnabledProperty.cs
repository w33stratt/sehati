using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TUKS.Base
{
    [Flags]
    public enum TuksEnabledProperty
    {
        None = 0,
        Port = 1,
        Dock = 2,
        BreakWaterArea = 4,
        TechnicalData = 8,
        SbnpFacilities = 16,
        Facilities = 32,
        TuksLocation = 64,
        ProjectLocation = 128,
        TuksPlan = 256,
        NearestTuks = 512,
        PortAuthority = 1024,
        NavigationDistrict = 2048,
        Document = 4096,
        Permit = 8192,
        Kbli = 16384,
    }
}
