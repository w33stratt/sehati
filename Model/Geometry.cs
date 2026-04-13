using Model.Common;

namespace Model
{
    public class Geometry : BaseEntity<long>
    {
        public GeometryCategory Category { get; set; }
        public string Geojson { get; set; }
    }
}
