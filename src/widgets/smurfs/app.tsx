import React, { memo, useCallback } from "react";
import Toggle from "@jetbrains/ring-ui-built/components/toggle/toggle";
import Banner from "@jetbrains/ring-ui-built/components/banner/banner";

// Register widget in YouTrack. To learn more, see https://www.jetbrains.com/help/youtrack/devportal-apps/apps-host-api.html
const host = await YTApp.register();

const AppComponent: React.FunctionComponent = () => {
  const [flags, setFlags] = React.useState<boolean[]>([false]);
  const [projects, setProjects] = React.useState<
    Array<{ id: string; shortName: string }>
  >([]);

  const callBackend = useCallback(
    async (id: string) => {
      const newFlags = [...flags];

      newFlags[projects.findIndex((p) => p.id === id)] =
        !flags[projects.findIndex((p) => p.id === id)];
      setFlags(newFlags);
      const result: { flag: boolean } = await host.fetchApp("backend/flag", {
        query: { flag: newFlags[projects.findIndex((p) => p.id === id)] },
      });
    },
    [flags]
  );

  const getProjects = useCallback(async () => {
    const projects: Array<{ id: string; shortName: string }> =
      await host.fetchYouTrack(
        "admin/projects?fields=id,name,shortName,createdBy(login,name,id),leader(login,name,id)"
      );

    console.log("Projects:", projects);
    setProjects(projects);
  }, []);

  React.useEffect(() => {
    getProjects();
  }, [getProjects]);

  return (
    <div className="widget" style={{ width: "100%" }}>
      <ul style={{ width: "100%", padding: 0, margin: 0 }}>
        {projects.map((project) => (
          <li key={project.id} style={{ width: "100%" }}>
            <Banner>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "500px",
                }}
              >
                {project.shortName}

                <Toggle
                  checked={
                    flags[projects.findIndex((p) => p.id === project.id)]
                  }
                  onClick={() => {
                    callBackend(project.id);
                  }}
                />
              </div>
            </Banner>
            <br />
          </li>
        ))}
      </ul>
    </div>
  );
};

export const App = memo(AppComponent);
