using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;




namespace TodoApp.Models;

public class TodoCollection
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]

    public string? Id { get; set; }

    public string Title { get; set; }

    public string Description { get; set; }

    public status status { get; set; } = status.Open;

    public priority priority { get; set; } = priority.Medium;


    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public string CreatedBy { get; set; } = "saroj";

}

public enum status {
    Open,
    InProcess,
    Resolves

}

public enum priority {
    High,
    Medium,
    Low
    
}