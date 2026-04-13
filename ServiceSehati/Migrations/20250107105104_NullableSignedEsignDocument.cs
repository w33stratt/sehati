using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceSehati.Migrations
{
    /// <inheritdoc />
    public partial class NullableSignedEsignDocument : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_esign_documents_uploads_fk_signed_id",
                table: "esign_documents");

            migrationBuilder.AlterColumn<long>(
                name: "fk_signed_id",
                table: "esign_documents",
                type: "bigint",
                nullable: true,
                oldClrType: typeof(long),
                oldType: "bigint");

            migrationBuilder.AddForeignKey(
                name: "fk_esign_documents_uploads_fk_signed_id",
                table: "esign_documents",
                column: "fk_signed_id",
                principalTable: "uploads",
                principalColumn: "id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_esign_documents_uploads_fk_signed_id",
                table: "esign_documents");

            migrationBuilder.AlterColumn<long>(
                name: "fk_signed_id",
                table: "esign_documents",
                type: "bigint",
                nullable: false,
                defaultValue: 0L,
                oldClrType: typeof(long),
                oldType: "bigint",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "fk_esign_documents_uploads_fk_signed_id",
                table: "esign_documents",
                column: "fk_signed_id",
                principalTable: "uploads",
                principalColumn: "id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
