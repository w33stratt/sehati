using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ServiceSehati.Migrations
{
    /// <inheritdoc />
    public partial class AddSenderAndDescriptionToEsignDocument : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_esign_documents_employees_fk_employee_id",
                table: "esign_documents");

            migrationBuilder.DropColumn(
                name: "type",
                table: "esign_documents");

            migrationBuilder.RenameColumn(
                name: "fk_employee_id",
                table: "esign_documents",
                newName: "fk_sender_id");

            migrationBuilder.RenameIndex(
                name: "ix_esign_documents_fk_employee_id",
                table: "esign_documents",
                newName: "ix_esign_documents_fk_sender_id");

            migrationBuilder.AddColumn<string>(
                name: "description",
                table: "esign_documents",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "fk_receiver_id",
                table: "esign_documents",
                type: "text",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "ix_esign_documents_fk_receiver_id",
                table: "esign_documents",
                column: "fk_receiver_id");

            migrationBuilder.AddForeignKey(
                name: "fk_esign_documents_employees_fk_receiver_id",
                table: "esign_documents",
                column: "fk_receiver_id",
                principalTable: "employees",
                principalColumn: "id");

            migrationBuilder.AddForeignKey(
                name: "fk_esign_documents_employees_fk_sender_id",
                table: "esign_documents",
                column: "fk_sender_id",
                principalTable: "employees",
                principalColumn: "id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "fk_esign_documents_employees_fk_receiver_id",
                table: "esign_documents");

            migrationBuilder.DropForeignKey(
                name: "fk_esign_documents_employees_fk_sender_id",
                table: "esign_documents");

            migrationBuilder.DropIndex(
                name: "ix_esign_documents_fk_receiver_id",
                table: "esign_documents");

            migrationBuilder.DropColumn(
                name: "description",
                table: "esign_documents");

            migrationBuilder.DropColumn(
                name: "fk_receiver_id",
                table: "esign_documents");

            migrationBuilder.RenameColumn(
                name: "fk_sender_id",
                table: "esign_documents",
                newName: "fk_employee_id");

            migrationBuilder.RenameIndex(
                name: "ix_esign_documents_fk_sender_id",
                table: "esign_documents",
                newName: "ix_esign_documents_fk_employee_id");

            migrationBuilder.AddColumn<int>(
                name: "type",
                table: "esign_documents",
                type: "integer",
                nullable: true);

            migrationBuilder.AddForeignKey(
                name: "fk_esign_documents_employees_fk_employee_id",
                table: "esign_documents",
                column: "fk_employee_id",
                principalTable: "employees",
                principalColumn: "id");
        }
    }
}
