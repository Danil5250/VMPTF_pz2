import { use, useEffect, useState } from "react"
import usersImported from "../../public/users_list.json"
import './style3.css'
import Task4 from "../task4/Task4"

const ALL_MARKER = "Усі"

const Task3 = () => {

    const [allGroups, setAllGroups] = useState([])
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([])
    const [selectedGroup, setSelectedGroup] = useState(ALL_MARKER)

    const uploadUsersFetch = async() => {
        const response = await fetch("../users_list.json")
        const data = await response.json()
        updateGroups(data.users)
        console.log(data.users)
        setUsers(data.users)
        //setUsers(usersImported.users)
        setLoading(false);
    }

    useEffect(() => {
        uploadUsersFetch()
    }, [])

    const filteredUsers = users.filter((v) => {
      //якщо грура користувача співпадає з вибраною або обрано, шо відобразити всі
        return v.group === selectedGroup || selectedGroup === ALL_MARKER
    });

    const updateGroups = (data) => {
        let groups = [ALL_MARKER]
        for(const el of data) {
            if(!groups.includes(el.group)) {
                groups.push(el.group)
            }
        }
        setAllGroups(groups)
    }

    const handleGroupChange = (g) => {
      setSelectedGroup(g);
    };

    const handleChangeUserGroup = (userId, newGroup) => {
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId
            ? { ...user, group: newGroup }
            : user
        )
      )
    }

    return (
        <>
         <div className="tabs">
            {allGroups.map((g) => (
              <button
                key={g}
                className={`tab${selectedGroup === g ? " active" : ""}`}
                onClick={() => handleGroupChange(g)}
              >
                {g === "ЦА" ? "Цільова аудиторія" : g}
              </button>
            ))}
          </div>

          <div className="list-wrap">
          {loading ? (
            <div className="skeleton">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="skel-card" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          ) : (
            <>
              <p className="list-meta">
                {filteredUsers.length} {filteredUsers.length === 1 ? "запис" : filteredUsers.length < 5 ? "записи" : "записів"}
              </p>
              {filteredUsers.length === 0 ? (
                <div className="empty">
                  <p className="empty-text">Нічого не знайдено</p>
                </div>
              ) : (
                <div className="user-list" key={`users`}>
                  {filteredUsers.map((user, i) => {
                    return (
                      <div
                        className="user-card"
                        key={user.id}
                        style={{ animationDelay: `${i * 0.04}s` }}
                      >
                        <div
                          className="avatar"
                        >
                          {user.name}
                        </div>

                        <div className="user-info">
                          <div className="user-name">{user.name}</div>
                          <div className="user-email">{user.email}</div>
                        </div>

                        <div className="tabs">
                          {allGroups.map((g) => (
                            <button
                              key={`${g} ${user.id}`}
                              className={`tab${user.group === g ? " active" : ""}`}
                              onClick={() => handleChangeUserGroup(user.id, g)}
                            >
                              {g === "ЦА" ? "Цільова аудиторія" : g}
                            </button>
                          ))}
                        </div>

                        <span className="user-id">#{user.id}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          <Task4/>

        </div>
        </>
    )
}

export default Task3