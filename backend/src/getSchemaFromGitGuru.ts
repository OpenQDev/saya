const FALLBACK_SCHEMA = {
  tables: {
    github_users: {
      columns: [
        "internal_id", "login", "name", "bio", "email", "company",
        "location", "followers", "following", "created_at", "type",
        "hireable", "twitter_username", "blog", "avatar_url"
      ]
    },
    dependencies: {
      columns: ["internal_id", "dependency_name", "dependency_file"]
    },
    users_to_dependencies: {
      columns: ["user_id", "dependency_id"]
    },
    github_user_rest_id_author_emails: {
      columns: ["rest_id", "email"]
    }
  }
};

let cachedSchema: any = null;

const getSchemaFromGitguru = async () => {
  if (cachedSchema) {
    return cachedSchema;
  }

  try {
    const response = await fetch(`${process.env.GITGURU_URL}/schema`);

    if (!response.ok) {
      console.error(
        "GitGuru schema request failed with status:",
        response.status,
        "- using fallback schema"
      );
      return FALLBACK_SCHEMA;
    }

    const schema = await response.json();
    cachedSchema = schema;
    return schema;
  } catch (error) {
    console.error("Error fetching schema from GitGuru, using fallback:", error);
    return FALLBACK_SCHEMA;
  }
};

export default getSchemaFromGitguru;
