using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;


namespace Model.Portal
{
    public class Tutorial : BaseEntity<long>
    {
        public string Name { get; set; }
        public bool IsPublished { get; set; }
        public int Order { get; set; }

        [ForeignKey(nameof(FkThumbnailId))]
        public Upload Thumbnail { get; set; }
        public long? FkThumbnailId { get; set; }

        [ForeignKey(nameof(FkVideoId))]
        public Upload Video { get; set; }
        public long? FkVideoId { get; set; }
    }
}
