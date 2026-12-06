using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CounterQuote.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddCountertopConfiguration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "CornerCost",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "CornerStyle",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Depth",
                table: "Jobs",
                type: "REAL",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "EdgeCost",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "EdgeProfile",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Length",
                table: "Jobs",
                type: "REAL",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "MaterialCost",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Shape",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "SinkCost",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "SinkType",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "TotalPrice",
                table: "Jobs",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Width",
                table: "Jobs",
                type: "REAL",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CornerCost",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "CornerStyle",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "Depth",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "EdgeCost",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "EdgeProfile",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "Length",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "MaterialCost",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "Shape",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "SinkCost",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "SinkType",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "TotalPrice",
                table: "Jobs");

            migrationBuilder.DropColumn(
                name: "Width",
                table: "Jobs");
        }
    }
}
