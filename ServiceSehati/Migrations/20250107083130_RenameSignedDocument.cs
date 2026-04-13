using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace ServiceSehati.Migrations
{
    /// <inheritdoc />
    public partial class RenameSignedDocument : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "signed_document_esign_logs");

            migrationBuilder.DropTable(
                name: "signed_documents");

            migrationBuilder.CreateTable(
                name: "esign_documents",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    name = table.Column<string>(type: "text", nullable: true),
                    type = table.Column<int>(type: "integer", nullable: true),
                    signed_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    fk_employee_id = table.Column<string>(type: "text", nullable: true),
                    fk_document_id = table.Column<long>(type: "bigint", nullable: false),
                    fk_signed_id = table.Column<long>(type: "bigint", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    created_by = table.Column<string>(type: "text", nullable: true),
                    updated_by = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_esign_documents", x => x.id);
                    table.ForeignKey(
                        name: "fk_esign_documents_employees_fk_employee_id",
                        column: x => x.fk_employee_id,
                        principalTable: "employees",
                        principalColumn: "id");
                    table.ForeignKey(
                        name: "fk_esign_documents_uploads_fk_document_id",
                        column: x => x.fk_document_id,
                        principalTable: "uploads",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_esign_documents_uploads_fk_signed_id",
                        column: x => x.fk_signed_id,
                        principalTable: "uploads",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "esign_document_logs",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    log_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    signer = table.Column<string>(type: "text", nullable: true),
                    succeed = table.Column<bool>(type: "boolean", nullable: false),
                    message = table.Column<string>(type: "text", nullable: true),
                    fk_entity_id = table.Column<long>(type: "bigint", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    created_by = table.Column<string>(type: "text", nullable: true),
                    updated_by = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_esign_document_logs", x => x.id);
                    table.ForeignKey(
                        name: "fk_esign_document_logs_esign_documents_fk_entity_id",
                        column: x => x.fk_entity_id,
                        principalTable: "esign_documents",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_esign_document_logs_fk_entity_id",
                table: "esign_document_logs",
                column: "fk_entity_id");

            migrationBuilder.CreateIndex(
                name: "ix_esign_documents_fk_document_id",
                table: "esign_documents",
                column: "fk_document_id");

            migrationBuilder.CreateIndex(
                name: "ix_esign_documents_fk_employee_id",
                table: "esign_documents",
                column: "fk_employee_id");

            migrationBuilder.CreateIndex(
                name: "ix_esign_documents_fk_signed_id",
                table: "esign_documents",
                column: "fk_signed_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "esign_document_logs");

            migrationBuilder.DropTable(
                name: "esign_documents");

            migrationBuilder.CreateTable(
                name: "signed_documents",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    fk_document_id = table.Column<long>(type: "bigint", nullable: false),
                    fk_employee_id = table.Column<string>(type: "text", nullable: true),
                    fk_signed_id = table.Column<long>(type: "bigint", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    created_by = table.Column<string>(type: "text", nullable: true),
                    name = table.Column<string>(type: "text", nullable: true),
                    signed_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    type = table.Column<int>(type: "integer", nullable: true),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_by = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_signed_documents", x => x.id);
                    table.ForeignKey(
                        name: "fk_signed_documents_employees_fk_employee_id",
                        column: x => x.fk_employee_id,
                        principalTable: "employees",
                        principalColumn: "id");
                    table.ForeignKey(
                        name: "fk_signed_documents_uploads_fk_document_id",
                        column: x => x.fk_document_id,
                        principalTable: "uploads",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_signed_documents_uploads_fk_signed_id",
                        column: x => x.fk_signed_id,
                        principalTable: "uploads",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "signed_document_esign_logs",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    fk_entity_id = table.Column<long>(type: "bigint", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    created_by = table.Column<string>(type: "text", nullable: true),
                    log_date = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    message = table.Column<string>(type: "text", nullable: true),
                    signer = table.Column<string>(type: "text", nullable: true),
                    succeed = table.Column<bool>(type: "boolean", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    updated_by = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_signed_document_esign_logs", x => x.id);
                    table.ForeignKey(
                        name: "fk_signed_document_esign_logs_signed_documents_fk_entity_id",
                        column: x => x.fk_entity_id,
                        principalTable: "signed_documents",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_signed_document_esign_logs_fk_entity_id",
                table: "signed_document_esign_logs",
                column: "fk_entity_id");

            migrationBuilder.CreateIndex(
                name: "ix_signed_documents_fk_document_id",
                table: "signed_documents",
                column: "fk_document_id");

            migrationBuilder.CreateIndex(
                name: "ix_signed_documents_fk_employee_id",
                table: "signed_documents",
                column: "fk_employee_id");

            migrationBuilder.CreateIndex(
                name: "ix_signed_documents_fk_signed_id",
                table: "signed_documents",
                column: "fk_signed_id");
        }
    }
}
