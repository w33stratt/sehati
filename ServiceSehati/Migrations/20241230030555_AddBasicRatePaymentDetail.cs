using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceSehati.Migrations
{
    /// <inheritdoc />
    public partial class AddBasicRatePaymentDetail : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "basic_rate",
                table: "payment_details",
                type: "numeric",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "basic_rate",
                table: "payment_details");
        }
    }
}
