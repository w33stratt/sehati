using Model.Common;

namespace Model
{
    public class Upload : BaseEntity<long>
    {
        public string Url { get; set; }
        public string ThumbnailUrl { get; set; }
        public string Name { get; set; }
        public long Size { get; set; }
        public UploadType Type { get; set; }
    }
}
