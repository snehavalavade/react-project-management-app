import NewProject from "./Components/NewProject";
import NoProjectSelected from "./Components/NoProjectSelected";
import ProjectsSidebar from "./Components/ProjectsSidebar";
import { useState } from "react";
import SelectedProject from "./Components/SelectedProject";

function App() {
    const [projectState, setProjectState] = useState({
        selectProjectId: undefined,
        projects: [],
        tasks: [],
    });

    function handleAddTasks(text) {
        setProjectState((prevState) => {
            const taskId = Math.random();
            const newTask = {
                text: text,
                projectId: prevState.selectProjectId,
                id: taskId,
            };
            return {
                ...prevState,
                tasks: [newTask, ...prevState.tasks],
            };
        });
    }

    function handleDeleteTasks(id) {
        setProjectState((prevState) => {
            return {
                ...prevState,
                tasks: prevState.tasks.filter((task) => task.id !== id),
            };
        });
    }

    function handleSelectProject(id) {
        setProjectState((prevState) => {
            return {
                ...prevState,
                selectProjectId: id,
            };
        });
    }

    function handleProjectState() {
        setProjectState((prevState) => {
            return {
                ...prevState,
                selectProjectId: null,
            };
        });
    }

    function handleCancelAddProject() {
        setProjectState((prevState) => {
            return {
                ...prevState,
                selectProjectId: undefined,
            };
        });
    }

    function handleAddProject(projectData) {
        setProjectState((prevState) => {
            const projectId = Math.random();
            const newProject = {
                ...projectData,
                id: projectId,
            };
            return {
                ...prevState,
                selectProjectId: undefined,
                projects: [...prevState.projects, newProject],
            };
        });
    }

    function handleDeleteProject() {
        setProjectState((prevState) => {
            return {
                ...prevState,
                selectProjectId: undefined,
                projects: prevState.projects.filter(
                    (project) => project.id !== prevState.selectProjectId
                ),
            };
        });
    }
    const selectedProject = projectState.projects.find(
        (project) => project.id === projectState.selectProjectId
    );
    let content = (
        <SelectedProject
            project={selectedProject}
            onDelete={handleDeleteProject}
            onAddTask={handleAddTasks}
            onDeleteTask={handleDeleteTasks}
            tasks={projectState.tasks}
        />
    );

    if (projectState.selectProjectId === null) {
        content = (
            <NewProject
                onAdd={handleAddProject}
                onCancel={handleCancelAddProject}
            />
        );
    } else if (projectState.selectProjectId === undefined) {
        content = <NoProjectSelected onStartAddProject={handleProjectState} />;
    }

    return (
        <>
            <main className="h-screen my-8 flex gap-8">
                <ProjectsSidebar
                    onStartAddProject={handleProjectState}
                    projects={projectState.projects}
                    onSelectProject={handleSelectProject}
                />
                {content}
            </main>
        </>
    );
}

export default App;
