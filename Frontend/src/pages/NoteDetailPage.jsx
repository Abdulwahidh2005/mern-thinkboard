import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import api from '../lib/axios.js'
import toast from 'react-hot-toast'
import { LoaderIcon, Trash2Icon, ArrowLeftIcon } from 'lucide-react'

const NoteDetailPage = () => {
  const [note, setNote] = useState({ title: "", content: "" })
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true)
      try {
        const res = await api.get(`/notes/${id}`)
        setNote(res.data)
      } catch (error) {
        toast.error("Error fetching note details")
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])

  const handleSave = async () => {
    if (!note.content.trim() || !note.title.trim()) {
      toast.error("Title and Content are required");
      return;
    }

    setSaving(true);
    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
      navigate("/");
    } catch (err) {
      toast.error("Error updating note! Please try again later");
      if (err.response?.status === 429) {
        toast.error("You are being rate limited. Please try again later.");
      }
    } finally {
      setSaving(false);
    }
  }

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await api.delete(`/notes/${id}`);
        toast.success("Note deleted successfully");
        navigate("/");
      } catch (err) {
        console.log("Error deleting note", err);
        if (err.response?.status === 429) {
          toast.error("You are being rate limited. Please try again later.");
        }
      }
    }
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className="max-w-2xl mx-auto">
          <div className='flex items-center justify-between mb-6'>
            <Link to={"/"} className='btn btn-ghost mb-6'>
              <ArrowLeftIcon className='size-5 inline-block ml-2' />
              Back to Notes
            </Link>
            <button className='btn btn-error btn-outline' onClick={handleDelete}>
              <Trash2Icon className='size-5' />
              Delete Note
            </button>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">
              <div className='form-control mb-4'>
                <label className='label'>
                  <span className='label-text'>Title</span>
                </label>
                <input
                  type="text"
                  placeholder='Note Title'
                  className='input input-bordered'
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>

              <div className='form-control mb-4'>
                <label className='label'>
                  <span className='label-text'>Content</span>
                </label>
                <textarea
                  placeholder='Write your note here'
                  className='textarea textarea-bordered h-32'
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>

              <div className="card-actions justify-end">
                <button className='btn btn-primary' disabled={saving} onClick={handleSave}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage
