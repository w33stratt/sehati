using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceSehati.Migrations
{
    /// <inheritdoc />
    public partial class AddCompanyNameOldNewPenyesuaianTersusTuks : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "company_name_new",
                table: "penyesuaian_tukses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_old",
                table: "penyesuaian_tukses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_new",
                table: "penyesuaian_tersuses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_old",
                table: "penyesuaian_tersuses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_new",
                table: "berita_acara_penyesuaian_tukses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_old",
                table: "berita_acara_penyesuaian_tukses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_new",
                table: "berita_acara_penyesuaian_tersuses",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "company_name_old",
                table: "berita_acara_penyesuaian_tersuses",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "company_name_new",
                table: "penyesuaian_tukses");

            migrationBuilder.DropColumn(
                name: "company_name_old",
                table: "penyesuaian_tukses");

            migrationBuilder.DropColumn(
                name: "company_name_new",
                table: "penyesuaian_tersuses");

            migrationBuilder.DropColumn(
                name: "company_name_old",
                table: "penyesuaian_tersuses");

            migrationBuilder.DropColumn(
                name: "company_name_new",
                table: "berita_acara_penyesuaian_tukses");

            migrationBuilder.DropColumn(
                name: "company_name_old",
                table: "berita_acara_penyesuaian_tukses");

            migrationBuilder.DropColumn(
                name: "company_name_new",
                table: "berita_acara_penyesuaian_tersuses");

            migrationBuilder.DropColumn(
                name: "company_name_old",
                table: "berita_acara_penyesuaian_tersuses");
        }
    }
}
