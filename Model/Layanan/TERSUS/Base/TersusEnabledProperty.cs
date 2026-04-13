using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TERSUS.Base
{
    [Flags]
    public enum TersusEnabledProperty
    {
        None = 0,
        Port = 1,
        Dock = 2,
        BreakWaterArea = 4,
        LandWorkArea = 8,
        WaterWorkArea = 16,
        PortInterestArea = 32,
        TechnicalData = 64,
        SbnpFacilities = 128,
        Facilities = 256,
        TersusLocation = 512,
        ProjectLocation = 1024,
        TersusPlan = 2048,
        NearestTersus = 4096,
        PortAuthority = 8192,
        NavigationDistrict = 16384,
        Document = 32768,
        Permit = 65536,
        Kbli = 131072,
    }
}
