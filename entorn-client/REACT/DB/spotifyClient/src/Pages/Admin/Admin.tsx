import { Link, Outlet } from "react-router";

const Admin =() => {
    return (
        <section className="admin-page">
            <h1>Admin Space</h1>
            <nav className="admin-nav">
                <Link to="SongManagement">Gestió de cançons</Link>
                <Link to="PlaylistManagement">Gestió de playlists</Link>
                <Link to="ArtistManagement">Gestió d'artistes</Link>
                <Link to="UserManagement">Gestió d'usuaris</Link>
                <Link to="FullSongsHistory">Historial</Link>
            </nav>
            <Outlet />
        </section>
    )
}

export default Admin;
