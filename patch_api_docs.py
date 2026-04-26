import json

def patch_file(filepath):
    try:
        with open(filepath, "r") as f:
            data = json.load(f)
            
        modified = False
        
        # 1. Add photoId to BusinessActorRequest
        schemas = data.get("components", {}).get("schemas", {})
        if "BusinessActorRequest" in schemas:
            props = schemas["BusinessActorRequest"].get("properties", {})
            if "photoId" not in props:
                props["photoId"] = {
                    "type": "string",
                    "description": "UUID du fichier uploadé via POST /files"
                }
                schemas["BusinessActorRequest"]["properties"] = props
                modified = True
                print(f"Added photoId to BusinessActorRequest in {filepath}")
                
        # 2. Add entityType to GET /system-audits/organization
        paths = data.get("paths", {})
        audit_org_path = paths.get("/system-audits/organization", {})
        if "get" in audit_org_path:
            params = audit_org_path["get"].get("parameters", [])
            has_entity_type = any(p.get("name") == "entityType" for p in params)
            if not has_entity_type:
                params.append({
                    "name": "entityType",
                    "in": "query",
                    "description": "Filtre par type d'entité",
                    "required": False,
                    "schema": {
                        "type": "string",
                        "enum": ["CUSTOMER", "SUPPLIER", "EMPLOYEE", "ORGANIZATION"]
                    }
                })
                audit_org_path["get"]["parameters"] = params
                modified = True
                print(f"Added entityType param to GET /system-audits/organization in {filepath}")
                
        if modified:
            with open(filepath, "w") as f:
                json.dump(data, f, indent=2)
                
    except FileNotFoundError:
        print(f"File {filepath} not found.")
    except Exception as e:
        print(f"Error processing {filepath}: {e}")

patch_file("api-docs.json")
patch_file("openapi.json")
